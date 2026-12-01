"use client";

import { useState } from "react";
import Link from "next/link";
import { GENERAL_QUESTIONS, STREAMS } from "@/lib/streams";

const INTERESTS: Array<[string, string]> = [
  ["computers", "Computers / Coding"],
  ["programming", "Programming"],
  ["agriculture", "Agriculture / Farming"],
  ["plants", "Plants"],
  ["animals", "Animals"],
  ["business", "Business"],
  ["economics", "Economics / Finance"],
  ["science", "Science / Research"],
  ["health", "Health / Medical"],
  ["engineering", "Engineering / Machines"],
  ["food", "Food"],
  ["environment", "Environment / Nature"],
  ["data", "Data / AI"],
  ["society", "Society / People"],
  ["design", "Design"],
  ["management", "Management"],
];

/**
 * Career Counselling Quiz v2 (spec pages 1 + 7).
 *
 * Step 1 (pehle): 12th stream select karen — Medical, Engineering
 * (non-medical), ICS, ICS with Physics, ya FA. Uske baad sirf wo
 * degrees dikhayi jayengi jo us stream se ki ja sakti hain.
 *
 * Step 2: agar apni interest pata hai to interests select karen;
 * agar pata nahi to 20 general questions (free time, life goals)
 * se interest nikala jayega. Quiz SIRF BS (undergraduate) degrees
 * suggest karta hai — MS/PhD kabhi nahi.
 */
export default function CounsellingQuizPage() {
  const [stream, setStream] = useState("");
  const [mode, setMode] = useState<"known" | "unknown" | "">("");
  const [educationLevel, setEducationLevel] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [favouriteSubject, setFavouriteSubject] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const toggleInterest = (value: string) => {
    setInterests((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value],
    );
  };

  const unknownComplete = GENERAL_QUESTIONS.every((q) => answers[q.id]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Career Counselling Quiz</h1>
      <p className="text-sm text-slate-500 mt-1">
        Pehle apna 12th stream batayen, phir interest — hum sirf BS
        (undergraduate) degrees suggest karenge jo aap kar sakte hain.
      </p>

      {/* Step 1 — 12th stream */}
      <div className="bg-white border rounded p-6 mt-6">
        <h2 className="font-bold mb-1">Step 1 — 12th mein kya kiya tha?</h2>
        <p className="text-sm text-slate-500 mb-3">
          Apna stream select karen — uske baad sirf wo degrees dikhayenge
          jo is stream se ki ja sakti hain.
        </p>
        <div className="space-y-2">
          {STREAMS.map((s) => (
            <label
              key={s.key}
              className={`flex items-start gap-3 border rounded px-4 py-3 cursor-pointer ${
                stream === s.key
                  ? "border-emerald-600 bg-emerald-50"
                  : "hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name="stream"
                value={s.key}
                checked={stream === s.key}
                onChange={() => setStream(s.key)}
                className="mt-1"
              />
              <span>
                <span className="font-semibold block">{s.label}</span>
                <span className="text-sm text-slate-500">{s.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Step 2 — education level */}
      {stream && (
        <div className="bg-white border rounded p-6 mt-4">
          <h2 className="font-bold mb-3">Step 2 — Education level</h2>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="education_level"
                value="matric"
                checked={educationLevel === "matric"}
                onChange={() => setEducationLevel("matric")}
              />{" "}
              Matric
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="education_level"
                value="inter"
                checked={educationLevel === "inter"}
                onChange={() => setEducationLevel("inter")}
              />{" "}
              Intermediate
            </label>
          </div>
        </div>
      )}

      {/* Step 3 — interest known or not */}
      {stream && educationLevel && (
        <div className="bg-white border rounded p-6 mt-4">
          <h2 className="font-bold mb-1">Step 3 — Interest ka pata hai?</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            <button
              type="button"
              onClick={() => setMode("known")}
              className={`border rounded px-4 py-2 text-sm font-semibold ${
                mode === "known"
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-white hover:bg-emerald-50"
              }`}
            >
              Haan, mujhe pata hai
            </button>
            <button
              type="button"
              onClick={() => setMode("unknown")}
              className={`border rounded px-4 py-2 text-sm font-semibold ${
                mode === "unknown"
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-white hover:bg-emerald-50"
              }`}
            >
              Nahi, pata nahi — 20 sawal poochhen
            </button>
          </div>
        </div>
      )}

      {/* Known interests */}
      {mode === "known" && (
        <form
          method="GET"
          action="/counselling/result"
          className="bg-white border rounded p-6 mt-4 space-y-6"
        >
          <input type="hidden" name="stream" value={stream} />
          <input type="hidden" name="education_level" value={educationLevel} />
          <div>
            <label className="block font-medium mb-2">
              Kin cheezon mein interest hai? (aik ya zyada select karen)
            </label>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {INTERESTS.map(([value, label]) => (
                <label
                  key={value}
                  className={`flex items-center gap-2 border rounded px-3 py-2 cursor-pointer ${
                    interests.includes(value) ? "border-emerald-600 bg-emerald-50" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    name="interests"
                    value={value}
                    checked={interests.includes(value)}
                    onChange={() => toggleInterest(value)}
                  />{" "}
                  {label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label
              className="block font-medium mb-2"
              htmlFor="favourite_subject"
            >
              Favourite subject (optional)
            </label>
            <input
              id="favourite_subject"
              type="text"
              name="favourite_subject"
              value={favouriteSubject}
              onChange={(e) => setFavouriteSubject(e.target.value)}
              placeholder="e.g. Computer Science, Biology..."
              className="w-full border border-slate-300 rounded px-3 py-2"
            />
          </div>
          <button
            type="submit"
            disabled={interests.length === 0}
            className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
          >
            Mujhe degrees suggest karen →
          </button>
          {interests.length === 0 && (
            <p className="text-xs text-slate-400 text-center">
              Kam se kam aik interest select karen.
            </p>
          )}
        </form>
      )}

      {/* Unknown interest — 20 general questions */}
      {mode === "unknown" && (
        <form
          method="GET"
          action="/counselling/result"
          className="bg-white border rounded p-6 mt-4 space-y-6"
        >
          <input type="hidden" name="stream" value={stream} />
          <input type="hidden" name="education_level" value={educationLevel} />
          <input type="hidden" name="mode" value="unknown" />
          <p className="text-sm text-slate-500">
            20 general sawal — apne free time aur life goals ke baare mein.
            Inke jawab se hum aapka interest samajh kar degrees suggest
            karenge. Koi sawal chhora to aage nahi barh sakenge.
          </p>
          {GENERAL_QUESTIONS.map((q, i) => (
            <div key={q.id}>
              <p className="font-medium mb-2">
                {i + 1}. {q.question}
              </p>
              <div className="space-y-1.5">
                {q.options.map((opt, oi) => (
                  <label
                    key={oi}
                    className={`flex items-start gap-2 border rounded px-3 py-2 text-sm cursor-pointer ${
                      answers[q.id] === opt.tags.join(",")
                        ? "border-emerald-600 bg-emerald-50"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.tags.join(",")}
                      checked={answers[q.id] === opt.tags.join(",")}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: opt.tags.join(","),
                        }))
                      }
                      className="mt-0.5"
                    />{" "}
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            type="submit"
            disabled={!unknownComplete}
            className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold disabled:opacity-50"
          >
            Mera interest nikalen aur degrees suggest karen →
          </button>
          {!unknownComplete && (
            <p className="text-xs text-slate-400 text-center">
              {GENERAL_QUESTIONS.length - Object.keys(answers).length} sawal
              baqi hain.
            </p>
          )}
        </form>
      )}

      <p className="text-sm text-slate-500 mt-6">
        Saari degrees bhi dekhna chahte hain?{" "}
        <Link href="/degrees" className="text-emerald-700 underline">
          All programs dekhen →
        </Link>
      </p>
    </div>
  );
}
