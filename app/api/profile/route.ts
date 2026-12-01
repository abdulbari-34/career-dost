import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// PATCH /api/profile — update the logged-in student's own profile
// (v2: name, bio, avatar URL, university, field, semester, level).
// The avatar is an image URL only — no file-upload storage exists.
export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const bio =
    typeof body.bio === "string" ? body.bio.trim() : null;
  const avatarUrl =
    typeof body.avatar_url === "string" && body.avatar_url.trim()
      ? body.avatar_url.trim()
      : null;
  const university =
    typeof body.university === "string" ? body.university.trim() : null;
  const fieldOfStudy =
    typeof body.field_of_study === "string"
      ? body.field_of_study.trim()
      : null;
  const educationLevel =
    typeof body.education_level === "string" ? body.education_level : null;
  const currentSemester =
    typeof body.current_semester === "number" ? body.current_semester : null;

  if (!name || name.length > 100) {
    return NextResponse.json(
      { error: "Name is required (max 100 characters)." },
      { status: 422 },
    );
  }
  if (bio && bio.length > 500) {
    return NextResponse.json(
      { error: "Bio must be at most 500 characters." },
      { status: 422 },
    );
  }
  if (avatarUrl && (!isValidUrl(avatarUrl) || avatarUrl.length > 500)) {
    return NextResponse.json(
      { error: "Avatar must be a valid http(s) image URL." },
      { status: 422 },
    );
  }
  if (
    educationLevel &&
    !["matric", "inter", "undergraduate", "postgraduate"].includes(
      educationLevel,
    )
  ) {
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

  const user = await prisma.user.update({
    where: { id: parseInt(session.user.id, 10) },
    data: {
      name,
      bio: bio || null,
      avatarUrl,
      university: university || null,
      fieldOfStudy: fieldOfStudy || null,
      educationLevel,
      currentSemester,
    },
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      avatarUrl: true,
      university: true,
      fieldOfStudy: true,
      educationLevel: true,
      currentSemester: true,
    },
  });

  return NextResponse.json({
    message: "Profile update ho gaya!",
    user,
  });
}
