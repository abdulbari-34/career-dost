import Link from "next/link";
import { LEARN_COMING_SOON } from "@/lib/learn-content";

export default function LearnHubPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Learning Hub</h1>
      <p className="text-sm text-slate-500 mt-1">
        Degree seekhne mein madad — step-by-step tracks aur animated lab
        guides. Video lessons bhi aa rahe hain (Coming Soon).
      </p>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Link
          href="/learn/bs-computer-science"
          className="bg-white border rounded p-5 hover:shadow block"
        >
          <h2 className="font-bold text-lg">
            BS Computer Science — Programming Tracks
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Basic → Intermediate → Advanced: programming seekhne ka poora
            raasta, Roman Urdu mein, practice tasks ke saath.
          </p>
          <p className="text-sm text-emerald-700 font-semibold mt-3">
            Tracks dekhen →
          </p>
        </Link>

        <Link
          href="/learn/mlt-labs"
          className="bg-white border rounded p-5 hover:shadow block"
        >
          <h2 className="font-bold text-lg">
            MLT Labs — Animated Step Guides
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Medical Laboratory Technology ke practicals: blood sample,
            blood grouping, CBC aur urine analysis — step by step, animated.
          </p>
          <p className="text-sm text-emerald-700 font-semibold mt-3">
            Labs dekhen →
          </p>
        </Link>

        {LEARN_COMING_SOON.map((item) => (
          <div
            key={item.title}
            className="bg-slate-50 border rounded p-5"
          >
            <h2 className="font-bold text-lg">
              {item.title}{" "}
              <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-0.5 rounded">
                Coming Soon
              </span>
            </h2>
            <p className="text-sm text-slate-500 mt-1">{item.note}</p>
          </div>
        ))}

        <div className="bg-emerald-50 border border-emerald-200 rounded p-5">
          <h2 className="font-bold text-lg">Video lessons — Coming Soon</h2>
          <p className="text-sm mt-1">
            Animated video lessons par kaam ho raha hai — bohoot jald ye
            feature bhi live ho jayega, jis se student videos se seekh
            sakenge. Tab tak tracks aur lab guides use karen.
          </p>
          <Link
            href="/vibe-coding"
            className="text-emerald-700 font-semibold text-sm underline"
          >
            Vibe Coding guide dekhen →
          </Link>
        </div>
      </div>
    </div>
  );
}
