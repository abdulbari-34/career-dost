import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import type { Community, CommunityPost } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import PostForm from "./PostForm";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 15;

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default async function CommunityDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const search = await searchParams;
  const page = Math.max(1, parseInt(search.page ?? "1", 10) || 1);

  // If the database is down, render a shell instead of a server error.
  let community: Community | null = null;
  let dbDown = false;
  try {
    community = await prisma.community.findUnique({
      where: { slug },
    });
  } catch {
    dbDown = true;
  }

  if (dbDown) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link
          href="/communities"
          className="text-sm text-emerald-700 underline"
        >
          ← All communities
        </Link>
        <div className="bg-amber-50 border border-amber-200 rounded p-6 mt-6">
          <p className="font-semibold">
            Community data abhi load nahi ho raha.
          </p>
          <p className="text-sm mt-1">
            Database setup chal raha hai — thodi der mein dobara try karen.
          </p>
        </div>
      </div>
    );
  }

  if (!community) notFound();

  let posts: (CommunityPost & { user: { name: string | null } })[] = [];
  let total = 0;
  try {
    [posts, total] = await Promise.all([
      prisma.communityPost.findMany({
        where: { communityId: community.id, status: "visible" },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      }),
      prisma.communityPost.count({
        where: { communityId: community.id, status: "visible" },
      }),
    ]);
  } catch {
    // Database unavailable — empty posts; the shell still renders.
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const session = await auth();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        href="/communities"
        className="text-sm text-emerald-700 underline"
      >
        ← All communities
      </Link>
      <h1 className="text-2xl font-bold mt-3">{community.name}</h1>
      <p className="text-slate-500 mt-1">
        {community.field} · {community.description}
      </p>

      {session?.user ? (
        <PostForm slug={community.slug} />
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded p-5 mt-6">
          <p>
            Post karne ke liye{" "}
            <Link href="/login" className="text-emerald-700 underline">
              login
            </Link>{" "}
            ya{" "}
            <Link href="/register" className="text-emerald-700 underline">
              free account banayen
            </Link>
            .
          </p>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <p className="text-slate-500">
            Abhi koi post nahi hai — pehli post aap karen!
          </p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="bg-white border rounded p-5">
              <p className="text-sm font-semibold">{post.user.name}</p>
              <p className="text-xs text-slate-400">
                {timeAgo(post.createdAt)}
              </p>
              <p className="mt-2 whitespace-pre-line">{post.body}</p>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex gap-2">
          {page > 1 && (
            <Link
              href={`/communities/${slug}?page=${page - 1}`}
              className="border rounded px-4 py-2 bg-white hover:bg-emerald-50"
            >
              ← Previous
            </Link>
          )}
          <span className="px-4 py-2 text-sm text-slate-500">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/communities/${slug}?page=${page + 1}`}
              className="border rounded px-4 py-2 bg-white hover:bg-emerald-50"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
