"use client";

import { useState } from "react";
import { MLT_LABS, type LabStep } from "@/lib/learn-content";

/**
 * MLT lab animated step-guide (v2, spec page 3).
 * Interactive CSS/JS animations — NOT video (video generation is
 * unavailable in this region). The student picks a procedure and
 * steps through it; each step shows a small animated visual.
 */
function StepVisual({ animation }: { animation: LabStep["animation"] }) {
  const box =
    "w-28 h-28 mx-auto bg-white border rounded-xl flex items-center justify-center overflow-hidden";
  if (animation === "pour") {
    return (
      <div className={box}>
        <div className="relative w-10 h-20 border-2 border-slate-400 rounded-b-xl overflow-hidden">
          <div className="cd-anim-pour absolute bottom-0 left-0 right-0 bg-red-400" />
        </div>
      </div>
    );
  }
  if (animation === "drop") {
    return (
      <div className={box}>
        <div className="relative w-16 h-20">
          <div className="cd-anim-drop absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-sky-500 rounded-full" />
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-12 h-2 bg-sky-200 rounded-full" />
        </div>
      </div>
    );
  }
  if (animation === "spin") {
    return (
      <div className={box}>
        <div className="cd-anim-spin w-16 h-16 rounded-full border-4 border-emerald-600 border-t-transparent" />
      </div>
    );
  }
  if (animation === "mix") {
    return (
      <div className={box}>
        <div className="cd-anim-mix relative w-10 h-20 border-2 border-slate-400 rounded-b-xl overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-violet-400" />
        </div>
      </div>
    );
  }
  if (animation === "read") {
    return (
      <div className={box}>
        <div className="cd-anim-read relative w-14 h-14">
          <div className="w-10 h-10 rounded-full border-4 border-slate-600 bg-sky-100" />
          <div className="absolute bottom-0 right-0 w-6 h-1.5 bg-slate-600 rotate-45 rounded" />
        </div>
      </div>
    );
  }
  return (
    <div className={box}>
      <div className="cd-anim-pulse">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#059669" />
          <path
            d="M7 12.5l3.2 3.2L17 9"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function MltLabGuide() {
  const [labId, setLabId] = useState(MLT_LABS[0].id);
  const [step, setStep] = useState(0);
  const lab = MLT_LABS.find((l) => l.id === labId) ?? MLT_LABS[0];
  const current = lab.steps[step];
  const progress = Math.round(((step + 1) / lab.steps.length) * 100);

  const pickLab = (id: string) => {
    setLabId(id);
    setStep(0);
  };

  return (
    <div>
      {/* Procedure picker */}
      <div className="flex flex-wrap gap-2">
        {MLT_LABS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => pickLab(l.id)}
            className={`border rounded px-4 py-2 text-sm font-semibold ${
              l.id === lab.id
                ? "bg-emerald-700 text-white border-emerald-700"
                : "bg-white hover:bg-emerald-50"
            }`}
          >
            {l.title}
          </button>
        ))}
      </div>

      <div className="bg-white border rounded p-6 mt-4">
        <h2 className="font-bold text-lg">{lab.title}</h2>
        <p className="text-sm text-slate-500 mt-1">{lab.intro}</p>
        <p className="text-sm mt-1">
          <strong>Waqt:</strong> {lab.duration} · <strong>Steps:</strong>{" "}
          {lab.steps.length}
        </p>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="h-2 bg-slate-200 rounded overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Step {step + 1} of {lab.steps.length} ({progress}%)
          </p>
        </div>

        {/* Step visual + content */}
        <div className="mt-5">
          <StepVisual animation={current.animation} />
          <h3 className="font-bold text-lg mt-4 text-center">
            {step + 1}. {current.title}
          </h3>
          <p className="text-sm mt-2 max-w-xl mx-auto text-center">
            {current.detail}
          </p>
        </div>

        {/* Step dots */}
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {lab.steps.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`w-8 h-8 rounded-full text-sm font-semibold border ${
                i === step
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : i < step
                    ? "bg-emerald-100 border-emerald-300"
                    : "bg-white hover:bg-emerald-50"
              }`}
              aria-label={`Step ${i + 1}: ${s.title}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex justify-between mt-5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="border rounded px-4 py-2 bg-white hover:bg-emerald-50 disabled:opacity-40"
          >
            ← Pehla step
          </button>
          <button
            type="button"
            disabled={step === lab.steps.length - 1}
            onClick={() =>
              setStep((s) => Math.min(lab.steps.length - 1, s + 1))
            }
            className="bg-emerald-700 text-white px-4 py-2 rounded font-semibold disabled:opacity-40"
          >
            Agla step →
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-400 mt-3">
        Ye animated step-guide hai — asal lab mein ye kaam trained
        technician ki nigrani mein hota hai. Safety rules (gloves,
        haath dhona, sharps disposal) hamesha follow karen.
      </p>
    </div>
  );
}
