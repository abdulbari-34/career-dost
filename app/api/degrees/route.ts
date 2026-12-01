import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";

// GET /api/degrees?level=&q=&page= — read-only degree list
// (Phase 1: for a future mobile app; write endpoints arrive with the
// mobile client in Phase 2).
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const level = searchParams.get("level");
  const q = (searchParams.get("q") ?? "").trim();
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const perPage = 20;

  const where = {
    status: "active",
    ...(level === "undergraduate" || level === "postgraduate"
      ? { level }
      : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { major: { contains: q } },
          ],
        }
      : {}),
  };

  try {
    const [degrees, total] = await Promise.all([
      prisma.degree.findMany({
        where,
        orderBy: { name: "asc" },
        take: perPage,
        skip: (page - 1) * perPage,
        select: degreeScalarSelect,
      }),
      prisma.degree.count({ where }),
    ]);

    return NextResponse.json({
      data: degrees,
      meta: {
        total,
        page,
        per_page: perPage,
        last_page: Math.max(1, Math.ceil(total / perPage)),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Database unavailable — please try again shortly." },
      { status: 503 },
    );
  }
}
