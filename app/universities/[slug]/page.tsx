import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // If the database is down, render a shell instead of a server error.
  let university: Awaited<
    ReturnType<typeof prisma.university.findUnique>
  > | null = null;
  let dbDown = false;
  try {
    university = await prisma.university.findUnique({
      where: { slug },
    });
  } catch {
    dbDown = true;
  }

  if (dbDown) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link
          href="/universities"
          className="text-sm text-emerald-700 underline"
        >
          ← All universities
        </Link>
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">
            University data abhi load nahi ho raha.
          </p>
          <p className="text-sm mt-1">
            Database setup chal raha hai — thodi der mein dobara try karen.
          </p>
        </div>
      </div>
    );
  }

  if (!university) notFound();

  // Programs offered by this university (only MNSUAM has degree
  // programmes in our database so far — other universities' programmes
  // are being added from HEC data).
  let degrees: Array<{
    id: number;
    name: string;
    slug: string;
    level: string;
    major: string | null;
    faculty: string | null;
    department: string | null;
  }> = [];
  try {
    degrees = await prisma.degree.findMany({
      where: { status: "active", universityId: university.id },
      select: {
        id: true,
        name: true,
        slug: true,
        level: true,
        major: true,
        faculty: true,
        department: true,
      },
      orderBy: [{ level: "asc" }, { name: "asc" }],
    });
  } catch {
    // Database unavailable — empty list; the shell still renders.
  }

  const undergrad = degrees.filter((d) => d.level === "undergraduate");
  const postgrad = degrees.filter((d) => d.level === "postgraduate");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link
        href="/universities"
        className="text-sm text-emerald-700 underline"
      >
        ← All universities
      </Link>

      <h1 className="text-3xl font-bold mt-3">
        {university.name}
        {university.shortName ? ` (${university.shortName})` : ""}
      </h1>
      <p className="text-slate-500 mt-1">
        {university.city ?? "City confirm ho raha hai"} ·{" "}
        {university.province} ·{" "}
        {university.type === "public"
          ? "Public university"
          : university.type === "private"
            ? "Private university"
            : "Sector confirm ho raha hai"}
        {university.establishedYear
          ? ` · Est. ${university.establishedYear}`
          : ""}
      </p>

      {university.description && (
        <div className="bg-white border rounded p-5 mt-4">
          <p className="text-sm">{university.description}</p>
        </div>
      )}

      {university.website && (
        <p className="mt-4 text-sm">
          Official website:{" "}
          <a
            href={university.website}
            target="_blank"
            rel="noopener"
            className="text-emerald-700 underline"
          >
            {university.website} →
          </a>
        </p>
      )}

      {/* Fees — honest TBD (fees change every admission cycle) */}
      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">Fees structure</h2>
        <p className="text-sm">
          Fees har admission cycle mein badalti hain — is liye yahan koi
          figure nahi likhi gayi. Official fee schedule ke liye university
          ki website check karen
          {university.website ? (
            <>
              :{" "}
              <a
                href={university.website}
                target="_blank"
                rel="noopener"
                className="text-emerald-700 underline"
              >
                {university.website} →
              </a>
            </>
          ) : (
            "."
          )}
        </p>
      </div>

      {/* Programmes */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-3">
          Degree programmes ({degrees.length})
        </h2>
        {degrees.length === 0 ? (
          <div className="bg-amber-50 border border-amber-200 rounded p-5">
            <p className="text-sm">
              Is university ke programmes abhi add ho rahe hain — HEC data
              se ahista ahista add honge. Kuch bhi invent nahi kiya gaya.
              Filhal MNSUAM ke programmes poori tarah available hain:{" "}
              <Link href="/degrees" className="text-emerald-700 underline">
                MNSUAM programmes dekhen →
              </Link>
            </p>
          </div>
        ) : (
          <>
            {undergrad.length > 0 && (
              <>
                <h3 className="font-bold mt-4 mb-2">
                  Undergraduate ({undergrad.length})
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {undergrad.map((d) => (
                    <Link
                      key={d.id}
                      href={`/degrees/${d.slug}`}
                      className="bg-white border rounded p-4 hover:shadow block"
                    >
                      <p className="font-semibold text-sm">
                        {d.name}
                        {d.major ? ` — ${d.major}` : ""}
                      </p>
                      <p className="text-xs text-slate-500">
                        {d.faculty}
                        {d.department ? ` · ${d.department}` : ""}
                      </p>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {postgrad.length > 0 && (
              <>
                <h3 className="font-bold mt-6 mb-2">
                  Postgraduate ({postgrad.length})
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {postgrad.map((d) => (
                    <Link
                      key={d.id}
                      href={`/degrees/${d.slug}`}
                      className="bg-white border rounded p-4 hover:shadow block"
                    >
                      <p className="font-semibold text-sm">
                        {d.name}
                        {d.major ? ` — ${d.major}` : ""}
                      </p>
                      <p className="text-xs text-slate-500">
                        {d.faculty}
                        {d.department ? ` · ${d.department}` : ""}
                      </p>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <p className="text-xs text-slate-400 mt-6">
        Source: Higher Education Commission (HEC) recognised universities
        list, retrieved 1 Dec 2026. Programme details: MNSUAM Prospectus
        2025-26.
      </p>
    </div>
  );
}
