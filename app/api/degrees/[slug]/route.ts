import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/degrees/[slug] — one degree with its subjects.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const degree = await prisma.degree.findUnique({
    where: { slug },
    include: {
      subjects: { orderBy: [{ semester: "asc" }, { code: "asc" }] },
    },
  });

  if (!degree) {
    return NextResponse.json({ error: "Degree not found." }, { status: 404 });
  }

  return NextResponse.json(degree);
}
