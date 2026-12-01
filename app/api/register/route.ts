import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

const EDUCATION_LEVELS = ["matric", "inter", "undergraduate", "postgraduate"];

// POST /api/register — create a student account.
// Profile fields (education level, university, field, semester) are
// optional at signup — the student can complete them later. They power
// the guidance + counselling personalisation.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.toLowerCase().trim() : "";
  const password =
    typeof body.password === "string" ? body.password : "";
  const passwordConfirmation =
    typeof body.password_confirmation === "string"
      ? body.password_confirmation
      : "";
  const educationLevel =
    typeof body.education_level === "string" ? body.education_level : null;
  const university =
    typeof body.university === "string" ? body.university.trim() : null;
  const fieldOfStudy =
    typeof body.field_of_study === "string"
      ? body.field_of_study.trim()
      : null;
  const currentSemester =
    typeof body.current_semester === "number" ? body.current_semester : null;

  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "Name is required (max 100 characters)." },
      { status: 422 },
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "A valid email address is required." },
      { status: 422 },
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 422 },
    );
  }
  if (password !== passwordConfirmation) {
    return NextResponse.json(
      { error: "Passwords do not match." },
      { status: 422 },
    );
  }
  if (educationLevel && !EDUCATION_LEVELS.includes(educationLevel)) {
    return NextResponse.json(
      { error: "Invalid education level." },
      { status: 422 },
    );
  }
  if (
    currentSemester !== null &&
    (!Number.isInteger(currentSemester) ||
      currentSemester < 1 ||
      currentSemester > 8)
  ) {
    return NextResponse.json(
      { error: "Current semester must be between 1 and 8." },
      { status: 422 },
    );
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "Is email se account pehle se bana hua hai." },
      { status: 422 },
    );
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: await bcrypt.hash(password, 12),
      role: "student",
      educationLevel,
      university: university || null,
      fieldOfStudy: fieldOfStudy || null,
      currentSemester,
    },
    select: { id: true, name: true, email: true },
  });

  return NextResponse.json(
    { message: "Welcome to Career Dost! Apka account ban gaya hai.", user },
    { status: 201 },
  );
}
