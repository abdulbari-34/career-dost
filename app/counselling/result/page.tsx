import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  GENERAL_QUESTIONS,
  eligibleStreams,
  streamLabel,
  type StreamKey,
} from "@/lib/streams";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

type SearchParams = {
  education_level?: string;
  stream?: string;
  interests?: string | string[];
  favourite_subject?: string;
  mode?: string;
  [key: string]: string | string[] | undefined;
};

export default async function CounsellingResultPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const educationLevel =
    params.education_level === "matric" || params.education_level === "inter"
      ? params.education_level
      : "";
  const stream = (params.stream ?? "").trim();
  const favouriteSubject = (params.favourite_subject ?? "").trim();

  // Interests come from one of two paths:
  // (a) known interests — the checkbox list;
  // (b) unknown interest — the 20 general questions; each answer
  //     carries 1–2 interest tags, counted to find the top interests.
  let interests: string[] = [];
  let derivedFromQuestions = false;
  if (params.mode === "unknown") {
    derivedFromQuestions = true;
    const counts = new Map<string, number>();
    for (const q of GENERAL_QUESTIONS) {
      const raw = params[q.id];
      const value = Array.isArray(raw) ? raw[0] : raw;
      if (!value) continue;
      for (const tag of value.split(",")) {
        const t = tag.trim();
        if (t) counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    interests = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([tag]) => tag);
  } else {
    interests = (
      Array.isArray(params.interests)
        ? params.interests
        : params.interests
          ? [params.interests]
          : []
    ).filter(Boolean);
  }

  // Rule-based recommendation (Phase 1 engine): score each ACTIVE
  // UNDERGRADUATE degree by how many of the student's chosen interest
  // tags appear in the degree's `field_tags`, then keep only degrees
  // the student's 12th stream can do. BS only — never MS/PhD.
  // This is a transparent keyword match, NOT an AI model — AI
  // counselling (Gemini API) plugs in here in a later phase. The AI
  // must never invent salary or scholarship figures — it may only use
  // the degree's stored notes or say "TBD".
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
  let streamFilteredOut = 0;

  if (educationLevel && interests.length > 0) {
    try {
      const degrees = await prisma.degree.findMany({
        where: { status: "active", level: "undergraduate" },
        select: {
          id: true,
          name: true,
          slug: true,
          major: true,
          faculty: true,
          department: true,
          level: true,
          jobsNote: true,
          salaryNote: true,
          fieldTags: true,
        },
      });

      const scored = degrees
        .map((degree) => {
          const tags = Array.isArray(degree.fieldTags)
            ? (degree.fieldTags as string[])
            : [];
          const matchedTags = tags.filter((tag) => interests.includes(tag));
          return { ...degree, matchScore: matchedTags.length, matchedTags };
        })
        .filter((degree) => degree.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore);

      // Stream filter: keep only degrees this 12th stream can do.
      const streamKept = stream
        ? scored.filter((degree) => {
            const ok = eligibleStreams(degree).includes(
              stream as StreamKey,
            );
            if (!ok) streamFilteredOut++;
            return ok;
          })
        : scored;

      matches = streamKept.slice(0, 3);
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
        {stream ? `12th stream: ${streamLabel(stream)} · ` : ""}
        {derivedFromQuestions
          ? `20 sawalon se nikla interest: ${interests.join(", ") || "—"}`
          : `Interests: ${interests.length > 0 ? interests.join(", ") : "—"}`}
        {favouriteSubject ? ` · Favourite subject: ${favouriteSubject}` : ""}
      </p>
      <p className="text-xs text-slate-400 mt-1">
        Sirf BS (undergraduate) degrees suggest ki jati hain — MS/PhD is
        quiz mein nahi aate.
      </p>

      {!educationLevel || interests.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">Quiz poora nahi hua.</p>
          <p className="text-sm mt-1">
            Education level, stream aur kam se kam aik interest (ya 20
            sawalon ke jawab) zaroori hain.{" "}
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
                {streamFilteredOut > 0
                  ? `Aapki interests se ${streamFilteredOut} degree(s) mili thin, lekin wo aapke 12th stream (${streamLabel(stream)}) se nahi ki ja sakti. `
                  : "Apki interests se koi degree match nahi hui. "}
                Alag interests select karke dobara try karen, ya{" "}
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
            Ye Phase 1 ka rule-based match hai (interest tags + 12th
            stream). Ye general guidance hai — final eligibility ke liye
            university ke official prospectus / admission policy zaroor
            check karen. AI-powered counselling (Roman Urdu mein tafseel
            ke saath) Phase 2 mein aayegi.
          </p>
        </>
      )}

      <div className="mt-6 flex flex-wrap gap-4">
        <Link
          href="/counselling"
          className="text-emerald-700 underline text-sm"
        >
          ← Quiz dobara karen
        </Link>
        <Link
          href="/degrees"
          className="text-emerald-700 underline text-sm"
        >
          Saari degrees dekhen →
        </Link>
      </div>
    </div>
  );
}
