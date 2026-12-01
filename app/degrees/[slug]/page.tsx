import Link from "next/link";
import { notFound } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function DegreeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // If the database is down, render a shell instead of a server error.
  let degree: Prisma.DegreeGetPayload<{
    include: { subjects: true; guidanceContents: true };
  }> | null = null;
  let dbDown = false;
  try {
    degree = await prisma.degree.findUnique({
      where: { slug },
      include: {
        subjects: { orderBy: [{ semester: "asc" }, { code: "asc" }] },
        guidanceContents: {
          where: { status: "published" },
          orderBy: { semester: "asc" },
        },
      },
    });
  } catch {
    dbDown = true;
  }

  if (dbDown) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link href="/degrees" className="text-sm text-emerald-700 underline">
          ← All degrees
        </Link>
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">Degree data abhi load nahi ho raha.</p>
          <p className="text-sm mt-1">
            Database setup chal raha hai — thodi der mein dobara try karen.
          </p>
        </div>
      </div>
    );
  }

  if (!degree) notFound();

  // Distinct semesters that have guidance (UG: none yet — course
  // tables are images in the prospectus; the page says so).
  const guideSemesters = [
    ...new Set(degree.guidanceContents.map((g) => g.semester)),
  ].sort((a, b) => a - b);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link href="/degrees" className="text-sm text-emerald-700 underline">
        ← All degrees
      </Link>

      <h1 className="text-3xl font-bold mt-3">
        {degree.name}
        {degree.major ? ` — ${degree.major}` : ""}
      </h1>
      <p className="text-slate-500 mt-1">
        {degree.faculty}
        {degree.department ? ` · ${degree.department}` : ""} ·{" "}
        {capitalize(degree.level)}
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white border rounded p-5">
          <h2 className="font-bold mb-2">Duration</h2>
          <p>{degree.durationText ?? "Not stated in prospectus"}</p>
        </div>
        <div className="bg-white border rounded p-5">
          <h2 className="font-bold mb-2">Total credit hours</h2>
          <p>{degree.totalCreditHours ?? "Not stated in prospectus"}</p>
        </div>
        <div className="bg-white border rounded p-5">
          <h2 className="font-bold mb-2">Source</h2>
          <p>{degree.source}</p>
        </div>
      </div>

      {degree.overview && (
        <div className="bg-white border rounded p-5 mt-4">
          <h2 className="font-bold mb-2">Overview</h2>
          <p>{degree.overview}</p>
        </div>
      )}

      {degree.eligibility && (
        <div className="bg-white border rounded p-5 mt-4">
          <h2 className="font-bold mb-2">Eligibility</h2>
          <p className="text-sm">{degree.eligibility}</p>
        </div>
      )}

      {/* Careers / salary / scholarships: verified figures only */}
      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">Jobs, salary aur scholarships</h2>
        <p>
          <strong>Jobs:</strong>{" "}
          {degree.jobsNote ?? "TBD — verify before publish"}
        </p>
        <p>
          <strong>Starting salary (Pakistan):</strong>{" "}
          {degree.salaryNote ?? "TBD — verify before publish"}
        </p>
        <p>
          <strong>Scholarships:</strong>{" "}
          {degree.scholarshipsNote ?? "TBD — verify before publish"}
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Career Dost sirf verified figures publish karta hai — ghalat data
          trust khatam kar deta hai.
        </p>
      </div>

      {degree.notes && (
        <div className="bg-amber-50 border border-amber-200 rounded p-5 mt-4">
          <h2 className="font-bold mb-2">Source note</h2>
          <p className="text-sm">{degree.notes}</p>
        </div>
      )}

      {/* Semester guides */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-3">Semester guides</h2>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <Link
              key={s}
              href={`/guide/${degree.slug}/semester-${s}`}
              className={`border rounded px-4 py-2 bg-white hover:bg-emerald-50 ${
                guideSemesters.includes(s)
                  ? "border-emerald-600 font-semibold"
                  : ""
              }`}
            >
              Semester {s}
              {guideSemesters.includes(s) && (
                <span className="text-emerald-700 text-xs">
                  {" "}
                  ● guide available
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Subjects (where seeded) */}
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-3">Subjects / courses</h2>
        {degree.subjects.length > 0 ? (
          <table className="w-full bg-white border rounded text-sm">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="px-3 py-2">Code</th>
                <th className="px-3 py-2">Title</th>
                <th className="px-3 py-2">Semester</th>
                <th className="px-3 py-2">CrH</th>
              </tr>
            </thead>
            <tbody>
              {degree.subjects.map((subject) => (
                <tr key={subject.id} className="border-t">
                  <td className="px-3 py-2 font-mono">{subject.code}</td>
                  <td className="px-3 py-2">{subject.title}</td>
                  <td className="px-3 py-2">{subject.semester ?? "—"}</td>
                  <td className="px-3 py-2">
                    {subject.creditHours ?? "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="bg-amber-50 border border-amber-200 rounded p-5">
            <p className="text-sm">
              Is degree ke semester-wise courses abhi add ho rahe hain.
              Undergraduate course tables prospectus mein images ki surat
              mein hain, is liye unhe text se nahi nikala ja saka — wo OCR /
              manual entry se ahista ahista add honge. Kuch bhi invent nahi
              kiya gaya.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
