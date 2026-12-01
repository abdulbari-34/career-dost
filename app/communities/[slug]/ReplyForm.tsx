"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReplyForm({
  slug,
  postId,
}: {
  slug: string;
  postId: number;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(
        `/api/communities/${slug}/posts/${postId}/replies`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ body }),
        },
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Reply nahi ho saka. Dobara try karen.");
        return;
      }
      setBody("");
      setOpen(false);
      router.refresh();
    } catch {
      setError("Network error — dobara try karen.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm text-emerald-700 font-semibold hover:underline"
      >
        Reply karen
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-3">
      <textarea
        rows={2}
        required
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Apna reply likhen..."
        className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
      />
      {error && <p className="text-sm text-red-700 mt-1">{error}</p>}
      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-emerald-700 text-white px-3 py-1.5 rounded text-sm font-semibold disabled:opacity-50"
        >
          {submitting ? "Reply ho raha hai..." : "Reply post karen"}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setBody("");
          }}
          className="border rounded px-3 py-1.5 text-sm bg-white"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
