import Link from "next/link";
import type { University } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { PROVINCE_OPTIONS } from "@/lib/universities";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

export default async function UniversitiesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    province?: string;
    type?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const provinceLabel = (params.province ?? "").trim();
  const province =
    PROVINCE_OPTIONS.find(([label]) => label === provinceLabel)?.[1] ?? "";
  const type =
    params.type === "public" || params.type === "private"
      ? params.type
      : "";
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);

  const where = {
    status: "active",
    ...(province ? { province } : {}),
    ...(type ? { type } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { city: { contains: q } },
            { shortName: { contains: q } },
          ],
        }
      : {}),
  };

  // Render the shell even when the database is down.
  let universities: University[] = [];
  let total = 0;
  try {
    [universities, total] = await Promise.all([
      prisma.university.findMany({
        where,
        orderBy: { name: "asc" },
        take: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      }),
      prisma.university.count({ where }),
    ]);
  } catch {
    // Database unavailable — empty results; the shell still renders.
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pageLink = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (provinceLabel) sp.set("province", provinceLabel);
    if (type) sp.set("type", type);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    return `/universities${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Explore Universities</h1>
      <p className="text-sm text-slate-500 mt-1">
        Pakistan ki HEC-recognised universities — {total} universities.
        Source: Higher Education Commission (HEC), retrieved 1 Dec 2026.
      </p>

      <form
        method="GET"
        action="/universities"
        className="mt-6 flex flex-wrap gap-2"
      >
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="University dhoondhen..."
          className="border border-slate-300 rounded px-3 py-2 flex-1 min-w-52"
        />
        <select
          name="province"
          defaultValue={provinceLabel}
          className="border border-slate-300 rounded px-3 py-2"
        >
          <option value="">All provinces</option>
          {PROVINCE_OPTIONS.map(([label]) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
        <select
          name="type"
          defaultValue={type}
          className="border border-slate-300 rounded px-3 py-2"
        >
          <option value="">Public + Private</option>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
        <button
          type="submit"
          className="bg-emerald-700 text-white px-4 rounded font-semibold"
        >
          Filter
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {universities.length === 0 ? (
          <p className="text-slate-500">
            Koi university nahi mili. Filter badal kar dobara try karen — ya
            database setup ke baad dobara dekhen.
          </p>
        ) : (
          universities.map((uni) => (
            <Link
              key={uni.id}
              href={`/universities/${uni.slug}`}
              className="bg-white border rounded p-5 hover:shadow block"
            >
              <h2 className="font-bold">
                {uni.name}
                {uni.shortName ? ` (${uni.shortName})` : ""}
              </h2>
              <p className="text-sm text-slate-500">
                {uni.city ?? "City confirm ho raha hai"} · {uni.province} ·{" "}
                <span
                  className={
                    uni.type === "public"
                      ? "bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-xs font-semibold"
                      : uni.type === "private"
                        ? "bg-sky-100 text-sky-800 px-2 py-0.5 rounded text-xs font-semibold"
                        : "bg-slate-100 px-2 py-0.5 rounded text-xs"
                  }
                >
                  {uni.type === "public"
                    ? "Public"
                    : uni.type === "private"
                      ? "Private"
                      : "Sector confirm ho raha hai"}
                </span>
              </p>
              {uni.establishedYear && (
                <p className="text-sm mt-1">Est. {uni.establishedYear}</p>
              )}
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

      <p className="text-xs text-slate-400 mt-6">
        University list: HEC recognised universities page
        (hec.gov.pk/english/universities/pages/recognised.aspx), retrieved
        1 Dec 2026. Kuch entries ke sheher/province confirm ho rahe hain —
        wo "confirm ho raha hai" likh kar dikhaye gaye hain, guess nahi
        kiye gaye.
      </p>
    </div>
  );
}
