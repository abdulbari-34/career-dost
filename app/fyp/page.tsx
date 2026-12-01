import Link from "next/link";
import type { Fyp } from "@prisma/client";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;

export default async function FypPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; university?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const university = (params.university ?? "").trim();
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const where = {
    status: "approved",
    ...(university ? { university: { contains: university } } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { description: { contains: q } },
            { department: { contains: q } },
          ],
        }
      : {}),
  };

  // Render the shell even when the database is down.
  let fyps: (Fyp & { user: { name: string | null; email: string } })[] = [];
  let total = 0;
  try {
    [fyps, total] = await Promise.all([
      prisma.fyp.findMany({
        where,
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        take: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      }),
      prisma.fyp.count({ where }),
    ]);
  } catch {
    // Database unavailable — empty results; the shell still renders.
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pageLink = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (university) sp.set("university", university);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    return `/fyp${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Final Year Projects Showcase</h1>
          <p className="text-sm text-slate-500 mt-1">
            Departments mein qaid projects ab live — doosre students inspire
            hon aur unhe scale karen.
          </p>
        </div>
        <Link
          href="/fyp/submit"
          className="bg-emerald-700 text-white px-4 py-2 rounded font-semibold"
        >
          + Apna FYP submit karen
        </Link>
      </div>

      <form method="GET" action="/fyp" className="mt-6 flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Search projects..."
          className="border border-slate-300 rounded px-3 py-2 flex-1 min-w-52"
        />
        <input
          type="text"
          name="university"
          defaultValue={university}
          placeholder="University..."
          className="border border-slate-300 rounded px-3 py-2"
        />
        <button
          type="submit"
          className="bg-emerald-700 text-white px-4 rounded font-semibold"
        >
          Search
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {fyps.length === 0 ? (
          <p className="text-slate-500">
            Abhi koi approved project nahi hai. Pehla project aap submit
            karen!
          </p>
        ) : (
          fyps.map((fyp) => (
            <div key={fyp.id} className="bg-white border rounded p-5">
              <h2 className="font-bold text-lg">
                {fyp.title}{" "}
                {fyp.user.email === "sample@careerdost.pk" && (
                  <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded">
                    Sample project
                  </span>
                )}
              </h2>
              <p className="text-sm text-slate-500">
                {fyp.university} · {fyp.department}
                {fyp.year ? ` · ${fyp.year}` : ""}
              </p>
              <p className="text-sm mt-2">
                {fyp.description.length > 220
                  ? `${fyp.description.slice(0, 220)}…`
                  : fyp.description}
              </p>
              <p className="text-xs text-slate-400 mt-2">
                By {fyp.user.name}
              </p>
              {/* v2 — contact the lister by email to team up & scale */}
              <p className="text-sm mt-2">
                <a
                  href={`mailto:${fyp.user.email}?subject=${encodeURIComponent(`Career Dost FYP: ${fyp.title}`)}`}
                  className="text-emerald-700 underline font-semibold"
                >
                  Contact karen / Team up →
                </a>{" "}
                <span className="text-xs text-slate-400">
                  ({fyp.user.email})
                </span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Is project ko aage scale karna chahte hain? Email karke team
                up karen.
              </p>
              <div className="flex gap-3 mt-3 text-sm">
                {fyp.demoUrl && (
                  <a
                    href={fyp.demoUrl}
                    target="_blank"
                    rel="noopener"
                    className="text-emerald-700 underline"
                  >
                    Live demo →
                  </a>
                )}
                {fyp.repoUrl && (
                  <a
                    href={fyp.repoUrl}
                    target="_blank"
                    rel="noopener"
                    className="text-emerald-700 underline"
                  >
                    Code →
                  </a>
                )}
              </div>
            </div>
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
