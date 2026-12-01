import Link from "next/link";
import { notFound } from "next/navigation";
import type { GuidanceContent, Subject } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";
import type { DegreeScalar } from "@/lib/degree-select";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function GuidePage({
  params,
}: {
  params: Promise<{ degreeSlug: string; semester: string }>;
}) {
  const { degreeSlug, semester: semesterParam } = await params;
  const semester = parseInt(semesterParam, 10);
  if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
    notFound();
  }

  // If the database is down, render a shell instead of a server error.
  let degree: DegreeScalar | null = null;
  let dbDown = false;
  try {
    degree = await prisma.degree.findUnique({
      where: { slug: degreeSlug },
      select: degreeScalarSelect,
    });
  } catch {
    dbDown = true;
  }

  if (dbDown) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/degrees" className="text-sm text-emerald-700 underline">
          ← All degrees
        </Link>
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">Guide data abhi load nahi ho raha.</p>
          <p className="text-sm mt-1">
            Database setup chal raha hai — thodi der mein dobara try karen.
          </p>
        </div>
      </div>
    );
  }

  if (!degree) notFound();

  let subjects: Subject[] = [];
  let articles: GuidanceContent[] = [];
  try {
    [subjects, articles] = await Promise.all([
      prisma.subject.findMany({
        where: { degreeId: degree.id, semester },
        orderBy: { code: "asc" },
      }),
      prisma.guidanceContent.findMany({
        where: { degreeId: degree.id, semester, status: "published" },
        orderBy: { title: "asc" },
      }),
    ]);
  } catch {
    // Database unavailable — the page already renders empty states.
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href={`/degrees/${degree.slug}`}
        className="text-sm text-emerald-700 underline"
      >
        ← {degree.name}
      </Link>
      <h1 className="text-2xl font-bold mt-3">
        Semester {semester} — {degree.name}
        {degree.major ? ` (${degree.major})` : ""}
      </h1>

      {/* Subjects */}
      <h2 className="text-xl font-bold mt-8 mb-3">Subjects</h2>
      {subjects.length > 0 ? (
        <table className="w-full bg-white border rounded text-sm">
          <thead>
            <tr className="bg-slate-100 text-left">
              <th className="px-3 py-2">Code</th>
              <th className="px-3 py-2">Title</th>
              <th className="px-3 py-2">CrH</th>
              <th className="px-3 py-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id} className="border-t">
                <td className="px-3 py-2 font-mono">{subject.code}</td>
                <td className="px-3 py-2">{subject.title}</td>
                <td className="px-3 py-2">{subject.creditHours ?? "—"}</td>
                <td className="px-3 py-2">{subject.notes ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded p-5">
          <p className="text-sm">
            Is semester ke subjects abhi add ho rahe hain.{" "}
            {degree.level === "undergraduate"
              ? "Undergraduate course tables prospectus mein images ki surat mein hain — unhe text se nahi nikala ja saka. Wo OCR / manual entry se ahista ahista add honge. Kuch bhi invent nahi kiya gaya."
              : "Is degree ke liye prospectus mein semester-wise split nahi di gayi."}
          </p>
        </div>
      )}

      {/* Guidance articles */}
      <h2 className="text-xl font-bold mt-8 mb-3">Guidance</h2>
      {articles.length > 0 ? (
        articles.map((article) => (
          <article
            key={article.id}
            className="bg-white border rounded p-5 mb-4"
          >
            <h3 className="font-bold text-lg">{article.title}</h3>
            <div className="prose prose-sm max-w-none mt-2 whitespace-pre-line">
              {article.body}
            </div>
          </article>
        ))
      ) : (
        <div className="bg-white border rounded p-5">
          <p className="text-sm text-slate-500">
            Is semester ke liye guidance article abhi likha ja raha hai.
            Jaldi aayega — pehle BS CS Semester 1 tayyar hai.
          </p>
        </div>
      )}

      {/* Semester navigation */}
      <div className="flex flex-wrap gap-2 mt-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
          <Link
            key={s}
            href={`/guide/${degree.slug}/${s}`}
            className={`border rounded px-3 py-1.5 text-sm bg-white ${
              s === semester
                ? "bg-emerald-700 text-white border-emerald-700"
                : "hover:bg-emerald-50"
            }`}
          >
            Sem {s}
          </Link>
        ))}
      </div>
    </div>
  );
}
