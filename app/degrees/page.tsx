import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";
import type { DegreeScalar } from "@/lib/degree-select";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function DegreesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    level?: string;
    faculty?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const level = params.level === "undergraduate" || params.level === "postgraduate" ? params.level : "";
  const faculty = (params.faculty ?? "").trim();
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const where = {
    status: "active",
    ...(level ? { level } : {}),
    ...(faculty ? { faculty } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { major: { contains: q } },
            { faculty: { contains: q } },
            { department: { contains: q } },
          ],
        }
      : {}),
  };

  // Render the page shell even when the database is not ready yet
  // (tables/seed pending) — otherwise the whole page shows a server
  // error instead of the site.
  let degrees: DegreeScalar[] = [];
  let total = 0;
  let faculties: { faculty: string | null }[] = [];
  try {
    [degrees, total, faculties] = await Promise.all([
      prisma.degree.findMany({
        where,
        orderBy: [{ level: "asc" }, { name: "asc" }],
        take: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
        select: degreeScalarSelect,
      }),
      prisma.degree.count({ where }),
      prisma.degree.findMany({
        where: { status: "active" },
        select: { faculty: true },
        distinct: ["faculty"],
        orderBy: { faculty: "asc" },
      }),
    ]);
  } catch {
    // Database unavailable — empty results; the shell above still renders.
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pageLink = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (level) sp.set("level", level);
    if (faculty) sp.set("faculty", faculty);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    return `/degrees${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Explore degrees</h1>
      <p className="text-sm text-slate-500 mt-1">
        MNSUAM Prospectus 2025-26 se — {total} programmes.
      </p>

      <form method="GET" action="/degrees" className="mt-6 flex flex-wrap gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search degrees..."
          className="border border-slate-300 rounded px-3 py-2 flex-1 min-w-52"
        />
        <select
          name="level"
          defaultValue={level}
          className="border border-slate-300 rounded px-3 py-2"
        >
          <option value="">All levels</option>
          <option value="undergraduate">Undergraduate</option>
          <option value="postgraduate">Postgraduate</option>
        </select>
        <select
          name="faculty"
          defaultValue={faculty}
          className="border border-slate-300 rounded px-3 py-2"
        >
          <option value="">All faculties</option>
          {faculties.map((f) =>
            f.faculty ? (
              <option key={f.faculty} value={f.faculty}>
                {f.faculty}
              </option>
            ) : null,
          )}
        </select>
        <button
          type="submit"
          className="bg-emerald-700 text-white px-4 rounded font-semibold"
        >
          Filter
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {degrees.length === 0 ? (
          <p className="text-slate-500">
            Koi degree nahi mili. Filter badal kar dobara try karen.
          </p>
        ) : (
          degrees.map((degree) => (
            <Link
              key={degree.id}
              href={`/degrees/${degree.slug}`}
              className="bg-white border rounded p-5 hover:shadow block"
            >
              <h2 className="font-bold">
                {degree.name}
                {degree.major ? ` — ${degree.major}` : ""}
              </h2>
              <p className="text-sm text-slate-500">
                {degree.faculty}
                {degree.department ? ` · ${degree.department}` : ""}
              </p>
              <p className="text-sm mt-1">
                <span className="bg-slate-100 px-2 py-0.5 rounded">
                  {capitalize(degree.level)}
                </span>
                {degree.durationText && (
                  <span className="ml-2">{degree.durationText}</span>
                )}
                {degree.totalCreditHours && (
                  <span className="ml-2">
                    {degree.totalCreditHours} CrH
                  </span>
                )}
              </p>
            </Link>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex gap-2">
          {page > 1 && (
            <Link
              href={pageLink(page - 1)}
              className="border rounded px-4 py-2 bg-white hover:bg-emerald-50"
            >
              ← Previous
            </Link>
          )}
          <span className="px-4 py-2 text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={pageLink(page + 1)}
              className="border rounded px-4 py-2 bg-white hover:bg-emerald-50"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
