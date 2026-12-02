import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";
import type { DegreeWithRelations } from "@/lib/degree-select";
import {
  DEGREE_EXTRAS,
  SCHOLARSHIPS,
  learnLinkFor,
} from "@/lib/degree-content";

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
  let degree: DegreeWithRelations | null = null;
  let dbDown = false;
  try {
    degree = await prisma.degree.findUnique({
      where: { slug },
      select: {
        ...degreeScalarSelect,
        subjects: { orderBy: [{ semester: "asc" }, { code: "asc" }] },
        guidanceContents: {
          where: { status: "published" },
          orderBy: { semester: "asc" },
        },
        university: {
          select: { id: true, name: true, slug: true, shortName: true },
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

  // v2 extras (editorial, general guidance — no invented figures).
  const extra = DEGREE_EXTRAS[degree.slug];
  const learnLink = learnLinkFor(degree.slug);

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
      {degree.university && (
        <p className="text-slate-500 mt-1">
          Offered by{" "}
          <Link
            href={`/universities/${degree.university.slug}`}
            className="text-emerald-700 underline"
          >
            {degree.university.name}
          </Link>
        </p>
      )}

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
        <p className="text-xs text-slate-400 mt-2">
          Career Dost sirf verified figures publish karta hai — ghalat data
          trust khatam kar deta hai. Pakistan mein kisi degree ki official
          starting salary ka data HEC ya Pakistan Bureau of Statistics
          publish nahi karta, is liye har degree ki salary "TBD" hai.
        </p>
        {/* Honest national context (PBS LFS 2024-25, sourced + dated) */}
        <div className="bg-slate-50 border rounded p-4 mt-3 text-sm">
          <p className="font-semibold">Pakistan mein tankhwah — aik andaza</p>
          <p className="mt-1">
            Pakistan mein paid employees ki average monthly wage Rs 39,042
            thi (formal sector: Rs 54,038). Earnings employer, sheher aur
            experience se bohat farq karti hain — ye aik national average
            hai, is degree ki salary nahi.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Source: Pakistan Bureau of Statistics, Labour Force Survey
            2024-25. Federal minimum wage: Rs 40,700/month (1 July 2026 se).
          </p>
        </div>
      </div>

      {/* v2 — Industries, field, countries */}
      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">Kis field mein, kin industries mein?</h2>
        {extra?.fieldNote && <p className="text-sm">{extra.fieldNote}</p>}
        {extra ? (
          <>
            <h3 className="font-semibold mt-3 text-sm">
              Kin industries mein kam kar sakte hain (aam tor par):
            </h3>
            <ul className="list-disc list-inside text-sm mt-1 space-y-0.5">
              {extra.industries.map((ind) => (
                <li key={ind}>{ind}</li>
              ))}
            </ul>
            <h3 className="font-semibold mt-3 text-sm">
              Kin countries mein opportunities milti hain (aam tor par):
            </h3>
            <p className="text-sm mt-1">{extra.countries.join(" · ")}</p>
            <p className="text-xs text-slate-400 mt-2">
              Ye general guidance hai — kisi mulk mein job ke liye us mulk
              ki visa aur recognition policy alag se check karen.
            </p>
          </>
        ) : (
          <p className="text-sm text-slate-500">
            Is degree ki industries aur countries ki list authentic data se
            verify ho rahi hai — jald add hogi. Kuch bhi invent nahi kiya
            gaya.
          </p>
        )}
      </div>

      {/* v2 — Scholarships (9 verified, official sources) */}
      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">
          Scholarships — kin par apply kar sakte hain?
        </h2>
        <p className="text-sm text-slate-500">
          Ye scholarships official sources (HEC, provincial governments)
          se verify ki gayi hain. Deadlines aur stipends har cycle mein
          badalte hain — apply karne se pehle official link zaroor check
          karen.
        </p>
        <div className="space-y-3 mt-3">
          {SCHOLARSHIPS.map((s) => (
            <div key={s.name} className="border rounded p-3">
              <p className="font-semibold text-sm">
                {s.name}{" "}
                <span className="text-xs font-normal text-slate-500">
                  — {s.provider}
                </span>
              </p>
              <p className="text-sm mt-1">{s.whatItCovers}</p>
              <p className="text-xs text-slate-500 mt-1">
                Status: {s.status} · Level: {s.level}
              </p>
              <a
                href={s.officialLink}
                target="_blank"
                rel="noopener"
                className="text-emerald-700 underline text-sm"
              >
                Official page →
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Note: PM Laptop Scheme scholarship nahi hai — wo laptops dene ki
          scheme hai, is liye is list mein nahi hai. {degree.scholarshipsNote ?? ""}
        </p>
      </div>

      {/* v2 — Fees (honest TBD: prospectus mein fee schedule nahi hai) */}
      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">Fees structure</h2>
        <p className="text-sm">
          MNSUAM ke prospectus mein per-program fee schedule nahi diya
          gaya. Fees har admission cycle mein badalti hain — is liye yahan
          koi figure nahi likhi gayi. Official fee ke liye university ki
          website check karen:{" "}
          <a
            href="https://mnsuam.edu.pk"
            target="_blank"
            rel="noopener"
            className="text-emerald-700 underline"
          >
            mnsuam.edu.pk →
          </a>
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Admission notices mein per-program semester fee likhi hoti hai —
          wo figure sirf us session ke liye hoti hai.
        </p>
      </div>

      {/* v2 — Learning track */}
      {learnLink && (
        <div className="bg-emerald-50 border border-emerald-200 rounded p-5 mt-4">
          <h2 className="font-bold mb-1">Is degree ko seekhne mein madad</h2>
          <p className="text-sm">
            {degree.slug === "bs-computer-science"
              ? "BS CS ke liye Basic / Intermediate / Advanced programming learning tracks tayyar hain — step by step seekhen."
              : "MLT ke practicals animated step-guides ki surat mein tayyar hain — har lab ko step by step dekhen."}
          </p>
          <Link
            href={learnLink}
            className="inline-block mt-3 bg-emerald-700 text-white px-4 py-2 rounded font-semibold text-sm"
          >
            Learning track dekhen →
          </Link>
        </div>
      )}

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
              href={`/guide/${degree.slug}/${s}`}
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
