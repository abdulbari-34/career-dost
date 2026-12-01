import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import type { Community } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import Avatar from "@/app/components/Avatar";
import PostForm from "./PostForm";
import ReplyForm from "./ReplyForm";
import LikeButton from "./LikeButton";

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

type PostWithMeta = {
  id: number;
  body: string;
  createdAt: Date;
  user: {
    id: number;
    name: string | null;
    avatarUrl: string | null;
    university: string | null;
  };
  replies: Array<{
    id: number;
    body: string;
    createdAt: Date;
    user: {
      id: number;
      name: string | null;
      avatarUrl: string | null;
      university: string | null;
    };
  }>;
  _count: { likes: number };
  likedByMe: boolean;
};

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

  const session = await auth();
  const myId = session?.user ? parseInt(session.user.id, 10) : null;

  let posts: PostWithMeta[] = [];
  let total = 0;
  try {
    const [rawPosts, count] = await Promise.all([
      prisma.communityPost.findMany({
        where: { communityId: community.id, status: "visible" },
        include: {
          user: {
            select: { id: true, name: true, avatarUrl: true, university: true },
          },
          replies: {
            where: { status: "visible" },
            include: {
              user: {
                select: { id: true, name: true, avatarUrl: true, university: true },
              },
            },
            orderBy: { createdAt: "asc" },
          },
          _count: { select: { likes: true } },
        },
        orderBy: { createdAt: "desc" },
        take: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
      }),
      prisma.communityPost.count({
        where: { communityId: community.id, status: "visible" },
      }),
    ]);
    total = count;

    let likedIds = new Set<number>();
    if (myId && rawPosts.length > 0) {
      const myLikes = await prisma.communityPostLike.findMany({
        where: {
          userId: myId,
          postId: { in: rawPosts.map((p) => p.id) },
        },
        select: { postId: true },
      });
      likedIds = new Set(myLikes.map((l) => l.postId));
    }

    posts = rawPosts.map((p) => ({ ...p, likedByMe: likedIds.has(p.id) }));
  } catch {
    // Database unavailable (or v2 tables not migrated yet) — the
    // shell still renders; posts stay empty.
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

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
            <article
              key={post.id}
              className="bg-white border rounded-xl p-5 shadow-sm"
            >
              {/* Author row — avatar + name (links to public profile) */}
              <div className="flex items-center gap-3">
                <Avatar
                  name={post.user.name}
                  avatarUrl={post.user.avatarUrl}
                  userId={post.user.id}
                />
                <div>
                  <Link
                    href={`/profile/${post.user.id}`}
                    className="text-sm font-semibold hover:underline"
                  >
                    {post.user.name}
                  </Link>
                  <p className="text-xs text-slate-400">
                    {post.user.university ?? "University nahi likhi"} ·{" "}
                    {timeAgo(post.createdAt)}
                  </p>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-line">{post.body}</p>

              {/* Actions: like + reply count */}
              <div className="flex items-center gap-4 mt-3 pt-3 border-t">
                <LikeButton
                  slug={slug}
                  postId={post.id}
                  initialLiked={post.likedByMe}
                  initialCount={post._count.likes}
                  loggedIn={Boolean(session?.user)}
                />
                <span className="text-sm text-slate-500">
                  {post.replies.length} repl
                  {post.replies.length === 1 ? "y" : "ies"}
                </span>
              </div>

              {/* Replies */}
              {post.replies.length > 0 && (
                <div className="mt-3 space-y-3 pl-4 border-l-2 border-emerald-100">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="flex items-start gap-2">
                      <Avatar
                        name={reply.user.name}
                        avatarUrl={reply.user.avatarUrl}
                        size="sm"
                        userId={reply.user.id}
                      />
                      <div className="bg-slate-50 border rounded-lg px-3 py-2 flex-1">
                        <p className="text-xs font-semibold">
                          <Link
                            href={`/profile/${reply.user.id}`}
                            className="hover:underline"
                          >
                            {reply.user.name}
                          </Link>{" "}
                          <span className="text-slate-400 font-normal">
                            · {reply.user.university ?? "—"} ·{" "}
                            {timeAgo(reply.createdAt)}
                          </span>
                        </p>
                        <p className="text-sm mt-0.5 whitespace-pre-line">
                          {reply.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {session?.user ? (
                <ReplyForm slug={slug} postId={post.id} />
              ) : (
                <p className="text-xs text-slate-400 mt-3">
                  Reply karne ke liye{" "}
                  <Link href="/login" className="text-emerald-700 underline">
                    login karen
                  </Link>
                  .
                </p>
              )}
            </article>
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
