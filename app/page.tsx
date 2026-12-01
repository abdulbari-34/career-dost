import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { degreeScalarSelect } from "@/lib/degree-select";
import type { DegreeScalar } from "@/lib/degree-select";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // The page shell (hero, search, pillars) must render even when the
  // database is not ready yet (tables/seed pending) — otherwise the
  // whole homepage shows a server error instead of the site.
  let featuredDegrees: DegreeScalar[] = [];
  let undergraduate = 0;
  let postgraduate = 0;
  let dbOk = true;
  try {
    featuredDegrees = await prisma.degree.findMany({
      where: { status: "active", isFeatured: true },
      orderBy: { name: "asc" },
      select: degreeScalarSelect,
    });

    [undergraduate, postgraduate] = await Promise.all([
      prisma.degree.count({
        where: { status: "active", level: "undergraduate" },
      }),
      prisma.degree.count({
        where: { status: "active", level: "postgraduate" },
      }),
    ]);
  } catch {
    dbOk = false;
  }

  const pillars = [
    {
      href: "/counselling",
      title: "1. Career Counselling",
      body: "Matric / Inter ke baad konsi degree? Pehle apna 12th stream batayen — phir interest ke hisaab se BS degrees suggest karenge.",
    },
    {
      href: "/degrees",
      title: "2. Degree Guidance",
      body: "Degree select karne ke baad semester-wise poori guidance — har semester, har subject.",
    },
    {
      href: "/coding-help",
      title: "3. Coding Help (Roman Urdu)",
      body: "Error aaye to paste karo — Roman Urdu mein samjhaye, sahi code aur YouTube links ke saath. Aam errors ki guide bhi hai.",
    },
    {
      href: "/communities",
      title: "4. Communities",
      body: "Apni field ke like-minded students se milen — har department ki apni community, plus general counselling community.",
    },
    {
      href: "/fyp",
      title: "5. FYP Showcase",
      body: "Final-year projects jo departments mein qaid rehte thay — ab live, taake doosre students inspire hon.",
    },
  ];

  const newSections = [
    {
      href: "/universities",
      title: "Explore Universities",
      body: "Pakistan ki 286 HEC-recognised universities — province aur public/private ke hisaab se. University par click karke uske programmes dekhen.",
    },
    {
      href: "/learn",
      title: "Learning Hub",
      body: "BS CS programming tracks (Basic → Advanced) aur MLT labs ke animated step-guides. Video lessons Coming Soon.",
    },
    {
      href: "/vibe-coding",
      title: "Vibe Coding Guide",
      body: "AI se coding seekhen — kahan se shuru karen, konsa tool kis liye acha hai, aur prompt engineering kaise karen.",
    },
    {
      href: "/guide-after-matric",
      title: "Matric ke baad Guide",
      body: "Matric ke baad konsa stream? Pre-Medical, Pre-Engineering, ICS, ICom ya FA — aur Inter ke baad kya karna hai.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-emerald-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h1 className="text-4xl font-bold leading-tight">
            Matric / Inter ke baad kya karna hai?
            <br />
            Career Dost batayega.
          </h1>
          <p className="mt-4 text-lg text-emerald-100 max-w-2xl">
            Pakistan ke students ke liye career counselling, semester-wise
            degree guidance, Roman-Urdu coding help, communities aur
            final-year project showcase — aik hi jagah.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/counselling"
              className="bg-white text-emerald-700 px-5 py-2.5 rounded font-semibold"
            >
              Start counselling quiz →
            </Link>
            <Link
              href="/degrees"
              className="border border-white px-5 py-2.5 rounded font-semibold"
            >
              Explore degrees
            </Link>
          </div>
          {dbOk && (
            <p className="mt-6 text-sm text-emerald-200">
              {undergraduate} undergraduate · {postgraduate} postgraduate
              programmes (MNSUAM Prospectus 2025-26)
            </p>
          )}
        </div>
      </section>

      {/* Degree search */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <form method="GET" action="/degrees" className="flex gap-2">
          <input
            type="text"
            name="q"
            placeholder="Degree dhoondhen — jaise 'Computer Science' ya 'Agronomy'..."
            className="flex-1 border border-slate-300 rounded px-4 py-2.5"
          />
          <button
            type="submit"
            className="bg-emerald-700 text-white px-5 rounded font-semibold"
          >
            Search
          </button>
        </form>
      </section>

      {/* 5 pillars */}
      <section className="max-w-6xl mx-auto px-4 pb-4">
        <h2 className="text-2xl font-bold mb-4">
          Career Dost kya karta hai? (5 pillars)
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {pillars.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="bg-white border rounded p-5 hover:shadow"
            >
              <h3 className="font-bold text-lg">{pillar.title}</h3>
              <p className="text-sm mt-1">{pillar.body}</p>
            </Link>
          ))}
          <div className="bg-emerald-50 border border-emerald-200 rounded p-5">
            <h3 className="font-bold text-lg">Shuru kaise karen?</h3>
            <p className="text-sm mt-1">
              Free account banayen, apni degree aur semester select karen —
              Career Dost apke hisaab se guide karega.
            </p>
            <Link
              href="/register"
              className="text-emerald-700 font-semibold text-sm underline"
            >
              Create free account →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured degrees */}
      {featuredDegrees.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-4">Featured degrees</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredDegrees.map((degree) => (
              <Link
                key={degree.id}
                href={`/degrees/${degree.slug}`}
                className="bg-white border rounded p-5 hover:shadow"
              >
                <h3 className="font-bold">
                  {degree.name}
                  {degree.major ? ` — ${degree.major}` : ""}
                </h3>
                <p className="text-sm text-slate-500">
                  {degree.faculty} ·{" "}
                  {degree.level.charAt(0).toUpperCase() +
                    degree.level.slice(1)}
                </p>
                {degree.durationText && (
                  <p className="text-sm mt-1">
                    Duration: {degree.durationText}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* New in v2 */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Aur kya naya hai?</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {newSections.map((section) => (
            <Link
              key={section.title}
              href={section.href}
              className="bg-white border rounded p-5 hover:shadow"
            >
              <h3 className="font-bold text-lg">{section.title}</h3>
              <p className="text-sm mt-1">{section.body}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
