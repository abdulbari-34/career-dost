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

// POST /api/fyp — submit a final-year project for the showcase.
// Stored as `pending` — it appears in the showcase only after an
// admin approves it (moderation, Phase 2 admin area).
export async function POST(request: Request) {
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

  const university =
    typeof body.university === "string" ? body.university.trim() : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const demoUrl =
    typeof body.demo_url === "string" && body.demo_url.trim()
      ? body.demo_url.trim()
      : null;
  const repoUrl =
    typeof body.repo_url === "string" && body.repo_url.trim()
      ? body.repo_url.trim()
      : null;
  const year = typeof body.year === "number" ? body.year : null;

  if (!university || university.length > 150) {
    return NextResponse.json(
      { error: "University is required (max 150 characters)." },
      { status: 422 },
    );
  }
  if (!department || department.length > 150) {
    return NextResponse.json(
      { error: "Department is required (max 150 characters)." },
      { status: 422 },
    );
  }
  if (!title || title.length > 200) {
    return NextResponse.json(
      { error: "Project title is required (max 200 characters)." },
      { status: 422 },
    );
  }
  if (!description || description.length > 3000) {
    return NextResponse.json(
      { error: "Description is required (max 3000 characters)." },
      { status: 422 },
    );
  }
  if (demoUrl && (!isValidUrl(demoUrl) || demoUrl.length > 500)) {
    return NextResponse.json(
      { error: "Demo URL must be a valid http(s) URL." },
      { status: 422 },
    );
  }
  if (repoUrl && (!isValidUrl(repoUrl) || repoUrl.length > 500)) {
    return NextResponse.json(
      { error: "Repository URL must be a valid http(s) URL." },
      { status: 422 },
    );
  }
  if (year !== null && (!Number.isInteger(year) || year < 2000 || year > 2100)) {
    return NextResponse.json(
      { error: "Year must be between 2000 and 2100." },
      { status: 422 },
    );
  }

  const fyp = await prisma.fyp.create({
    data: {
      userId: parseInt(session.user.id, 10),
      university,
      department,
      title,
      description,
      demoUrl,
      repoUrl,
      year,
      status: "pending",
    },
  });

  return NextResponse.json(
    {
      id: fyp.id,
      message:
        "Shukriya! Aapka project review ke liye submit ho gaya hai. Approve hote hi showcase mein nazar ayega.",
    },
    { status: 201 },
  );
}
