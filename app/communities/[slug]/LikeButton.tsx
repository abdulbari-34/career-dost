"use client";

import { useState } from "react";

export default function LikeButton({
  slug,
  postId,
  initialLiked,
  initialCount,
  loggedIn,
}: {
  slug: string;
  postId: number;
  initialLiked: boolean;
  initialCount: number;
  loggedIn: boolean;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (!loggedIn || busy) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/communities/${slug}/posts/${postId}/like`,
        { method: "POST" },
      );
      if (!res.ok) return;
      const data = await res.json();
      setLiked(data.liked);
      setCount(data.count);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!loggedIn || busy}
      title={loggedIn ? "Like karen" : "Like karne ke liye login karen"}
      className={`text-sm font-semibold ${
        liked ? "text-rose-600" : "text-slate-500 hover:text-rose-600"
      } disabled:opacity-60`}
    >
      {liked ? "♥" : "♡"} {count}
    </button>
  );
}
