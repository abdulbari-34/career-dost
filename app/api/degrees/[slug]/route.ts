import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";

// GET /api/degrees/[slug] — one degree with its subjects.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  let degree;
  try {
    degree = await prisma.degree.findUnique({
      where: { slug },
      select: {
        ...degreeScalarSelect,
        subjects: { orderBy: [{ semester: "asc" }, { code: "asc" }] },
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Database unavailable — please try again shortly." },
      { status: 503 },
    );
  }

  if (!degree) {
    return NextResponse.json({ error: "Degree not found." }, { status: 404 });
  }

  return NextResponse.json(degree);
}
