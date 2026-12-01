"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Result = {
  id: number;
  explanation: string;
  keywords: string[];
  links?: string[];
  status: string;
  source?: string;
  kbTitle?: string | null;
};

export default function CodingForm() {
  const router = useRouter();
  const [language, setLanguage] = useState("");
  const [errorText, setErrorText] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/coding-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: language.trim() || null,
          error_text: errorText,
          code_snippet: codeSnippet.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Kuch ghalat ho gaya. Dobara try karen.");
        return;
      }
      setResult(data);
      setErrorText("");
      setCodeSnippet("");
      router.refresh();
    } catch {
      setError("Network error — dobara try karen.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="bg-white border rounded p-6 mt-6 space-y-4"
      >
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="language"
          >
            Programming language (optional)
          </label>
          <input
            id="language"
            type="text"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            placeholder="e.g. C++, Python, Java"
            className="w-full border border-slate-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="error_text"
          >
            Error message *
          </label>
          <textarea
            id="error_text"
            rows={4}
            required
            value={errorText}
            onChange={(e) => setErrorText(e.target.value)}
            placeholder="Error message yahan paste karen..."
            className="w-full border border-slate-300 rounded px-3 py-2 font-mono text-sm"
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="code_snippet"
          >
            Code snippet (optional)
          </label>
          <textarea
            id="code_snippet"
            rows={6}
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Apna code yahan paste karen..."
            className="w-full border border-slate-300 rounded px-3 py-2 font-mono text-sm"
          />
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="bg-emerald-700 text-white px-5 py-2.5 rounded font-semibold disabled:opacity-50"
        >
          {submitting ? "Save ho raha hai..." : "Samjhayen →"}
        </button>
      </form>

      {result && (
        <div className="bg-white border rounded p-6 mt-6">
          <h2 className="font-bold text-lg">Aapka error</h2>
          {result.kbTitle && (
            <p className="text-sm mt-1">
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-xs font-semibold">
                Guide se jawab mila
              </span>{" "}
              <span className="font-semibold">{result.kbTitle}</span>
            </p>
          )}
          <h3 className="font-bold mt-4">Wazahat (Roman Urdu)</h3>
          <p className="mt-1 whitespace-pre-line">{result.explanation}</p>
          {result.links && result.links.length > 0 && (
            <>
              <h3 className="font-bold mt-4">YouTube par dekhen</h3>
              <ul className="list-disc list-inside text-sm mt-1">
                {result.links.map((link, i) => (
                  <li key={link}>
                    <a
                      className="text-emerald-700 underline"
                      target="_blank"
                      rel="noopener"
                      href={link}
                    >
                      {result.keywords[i] ?? "YouTube par search karen"}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {result.keywords.length > 0 && (!result.links || result.links.length === 0) && (
            <>
              <h3 className="font-bold mt-4">YouTube par search karen</h3>
              <ul className="list-disc list-inside text-sm mt-1">
                {result.keywords.map((keyword) => (
                  <li key={keyword}>
                    <a
                      className="text-emerald-700 underline"
                      target="_blank"
                      rel="noopener"
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(keyword)}`}
                    >
                      {keyword}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="text-xs text-slate-400 mt-3">
            Status:{" "}
            {result.status === "pending_ai"
              ? "AI explanation pending — ye feature AI API se connect ho raha hai."
              : "Explained — humari curated guide se"}
          </p>
        </div>
      )}
    </>
  );
}
