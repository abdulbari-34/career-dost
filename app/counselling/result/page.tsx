import Link from "next/link";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function CounsellingResultPage({
  searchParams,
}: {
  searchParams: Promise<{
    education_level?: string;
    interests?: string | string[];
    favourite_subject?: string;
  }>;
}) {
  const params = await searchParams;
  const educationLevel =
    params.education_level === "matric" || params.education_level === "inter"
      ? params.education_level
      : "";
  const interests = (
    Array.isArray(params.interests)
      ? params.interests
      : params.interests
        ? [params.interests]
        : []
  ).filter(Boolean);
  const favouriteSubject = (params.favourite_subject ?? "").trim();

  // Rule-based recommendation (Phase 1 engine): score each active
  // degree by how many of the student's chosen interest tags appear
  // in the degree's `field_tags`. This is a transparent keyword match,
  // NOT an AI model — AI counselling (Gemini API) plugs in here in a
  // later phase. The AI must never invent salary or scholarship
  // figures — it may only use the degree's stored notes or say "TBD".
  let dbDown = false;
  let matches: Array<{
    id: number;
    name: string;
    slug: string;
    major: string | null;
    faculty: string | null;
    level: string;
    jobsNote: string | null;
    salaryNote: string | null;
    matchScore: number;
    matchedTags: string[];
  }> = [];

  if (educationLevel && interests.length > 0) {
    try {
      const degrees = await prisma.degree.findMany({
        where: { status: "active" },
        select: {
          id: true,
          name: true,
          slug: true,
          major: true,
          faculty: true,
          level: true,
          jobsNote: true,
          salaryNote: true,
          fieldTags: true,
        },
      });

      matches = degrees
        .map((degree) => {
          const tags = Array.isArray(degree.fieldTags)
            ? (degree.fieldTags as string[])
            : [];
          const matchedTags = tags.filter((tag) => interests.includes(tag));
          return { ...degree, matchScore: matchedTags.length, matchedTags };
        })
        .filter((degree) => degree.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);
    } catch {
      // Database down — matches stay empty; the page shows a message.
      dbDown = true;
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Aapke liye suggested degrees</h1>
      <p className="text-sm text-slate-500 mt-1">
        {educationLevel ? `Education: ${capitalize(educationLevel)} · ` : ""}
        Interests: {interests.length > 0 ? interests.join(", ") : "—"}
        {favouriteSubject ? ` · Favourite subject: ${favouriteSubject}` : ""}
      </p>

      {!educationLevel || interests.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">Quiz poora nahi hua.</p>
          <p className="text-sm mt-1">
            Education level aur kam se kam aik interest select karna zaroori
            hai.{" "}
            <Link className="text-emerald-700 underline" href="/counselling">
              Quiz dobara karen
            </Link>
            .
          </p>
        </div>
      ) : matches.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          {dbDown ? (
            <>
              <p className="font-semibold">
                Degree data abhi load nahi ho raha.
              </p>
              <p className="text-sm mt-1">
                Database setup chal raha hai — thodi der mein dobara try
                karen, ya{" "}
                <Link className="text-emerald-700 underline" href="/degrees">
                  saari degrees explore karen
                </Link>
                .
              </p>
            </>
          ) : (
            <>
              <p className="font-semibold">Koi match nahi mila.</p>
              <p className="text-sm mt-1">
                Apki interests se koi degree match nahi hui. Alag interests
                select karke dobara try karen, ya{" "}
                <Link className="text-emerald-700 underline" href="/degrees">
                  saari degrees explore karen
                </Link>
                .
              </p>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="space-y-4 mt-6">
            {matches.map((degree, index) => (
              <Link
                key={degree.id}
                href={`/degrees/${degree.slug}`}
                className="bg-white border rounded p-5 block hover:shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-bold text-lg">
                      #{index + 1} — {degree.name}
                      {degree.major ? ` — ${degree.major}` : ""}
                    </h2>
                    <p className="text-sm text-slate-500">
                      {degree.faculty} · {capitalize(degree.level)}
                    </p>
                    <p className="text-sm mt-2">
                      Match: {degree.matchedTags.join(", ")}
                    </p>
                    <p className="text-sm mt-1">
                      <strong>Jobs:</strong>{" "}
                      {degree.jobsNote ?? "TBD — verify before publish"}
                    </p>
                    <p className="text-sm">
                      <strong>Starting salary:</strong>{" "}
                      {degree.salaryNote ?? "TBD — verify before publish"}
                    </p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded whitespace-nowrap">
                    {degree.matchScore} / {interests.length} match
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4">
            Ye Phase 1 ka rule-based match hai (interest tags). AI-powered
            counselling (Roman Urdu mein tafseel ke saath) Phase 2 mein
            aayegi.
          </p>
        </>
      )}

      <div className="mt-6">
        <Link
          href="/counselling"
          className="text-emerald-700 underline text-sm"
        >
          ← Quiz dobara karen
        </Link>
      </div>
    </div>
  );
}
