import Link from "next/link";
import { notFound } from "next/navigation";
import { BS_CS_TRACKS, LEARN_COMING_SOON } from "@/lib/learn-content";
import MltLabGuide from "../MltLabGuide";

const KNOWN_SLUGS = ["bs-computer-science", "mlt-labs"];

export default async function LearnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!KNOWN_SLUGS.includes(slug)) notFound();

  if (slug === "mlt-labs") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/learn" className="text-sm text-emerald-700 underline">
          ← Learning Hub
        </Link>
        <h1 className="text-2xl font-bold mt-3">
          MLT Labs — Animated Step Guides
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          BS Medical Laboratory Technology ke practicals — har lab ko step
          by step, animated guides ke saath. Video lessons bhi jald aa rahe
          hain.
        </p>
        <div className="mt-6">
          <MltLabGuide />
        </div>
        <p className="text-sm mt-6">
          Apni degree ka page dekhen:{" "}
          <Link
            href="/degrees/bs-medical-laboratory-technology"
            className="text-emerald-700 underline"
          >
            BS Medical Laboratory Technology →
          </Link>
        </p>
      </div>
    );
  }

  // bs-computer-science — Basic / Intermediate / Advanced tracks
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link href="/learn" className="text-sm text-emerald-700 underline">
        ← Learning Hub
      </Link>
      <h1 className="text-2xl font-bold mt-3">
        BS Computer Science — Programming Learning Tracks
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Basic se Advanced tak — programming seekhne ka poora raasta, Roman
        Urdu mein. Har level ke baad practice task hai; error aaye to{" "}
        <Link href="/coding-help" className="text-emerald-700 underline">
          Coding Help
        </Link>{" "}
        mein paste karen.
      </p>

      <div className="space-y-6 mt-6">
        {BS_CS_TRACKS.map((track, i) => (
          <section
            key={track.level}
            className="bg-white border rounded p-6"
          >
            <div className="flex items-center gap-3">
              <span className="bg-emerald-700 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold">
                {i + 1}
              </span>
              <div>
                <h2 className="font-bold text-xl">{track.level}</h2>
                <p className="text-sm text-slate-500">{track.tagline}</p>
              </div>
            </div>
            <p className="text-sm mt-3">
              <strong>Is level ke baad:</strong> {track.goal}
            </p>
            <div className="mt-4 space-y-3">
              {track.topics.map((topic) => (
                <details key={topic.title} className="border rounded p-3">
                  <summary className="font-semibold text-sm cursor-pointer">
                    {topic.title}
                  </summary>
                  <p className="text-sm mt-2">{topic.detail}</p>
                </details>
              ))}
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded p-3 mt-4">
              <p className="text-sm">
                <strong>Practice:</strong> {track.practice}
              </p>
            </div>
          </section>
        ))}
      </div>

      <div className="bg-white border rounded p-5 mt-6">
        <h2 className="font-bold">Aage kya?</h2>
        <p className="text-sm mt-1">
          Advanced ke baad apna FYP banayen aur{" "}
          <Link href="/fyp" className="text-emerald-700 underline">
            FYP Showcase
          </Link>{" "}
          mein list karen — ya{" "}
          <Link href="/vibe-coding" className="text-emerald-700 underline">
            Vibe Coding guide
          </Link>{" "}
          se AI tools se project banayen.
        </p>
      </div>

      {/* Coming soon cross-links */}
      <div className="mt-6">
        <h2 className="font-bold">Jald aa raha hai</h2>
        <ul className="list-disc list-inside text-sm text-slate-500 mt-1">
          {LEARN_COMING_SOON.map((item) => (
            <li key={item.title}>
              {item.title} — {item.note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
