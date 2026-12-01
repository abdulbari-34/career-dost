"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PostForm({ slug }: { slug: string }) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/communities/${slug}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Post nahi ho saka. Dobara try karen.");
        return;
      }
      setBody("");
      router.refresh();
    } catch {
      setError("Network error — dobara try karen.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white border rounded p-5 mt-6"
    >
      <label className="block text-sm font-medium mb-1" htmlFor="body">
        Kuch likhen...
      </label>
      <textarea
        id="body"
        rows={3}
        required
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Apna sawal ya baat yahan likhen..."
        className="w-full border border-slate-300 rounded px-3 py-2"
      />
      {error && <p className="text-sm text-red-700 mt-2">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="bg-emerald-700 text-white px-4 py-2 rounded font-semibold mt-3 disabled:opacity-50"
      >
        {submitting ? "Post ho raha hai..." : "Post karen"}
      </button>
    </form>
  );
}
