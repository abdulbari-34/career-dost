import Link from "next/link";
import type { Community } from "@prisma/client";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function CommunitiesPage() {
  // Render the shell even when the database is down.
  let communities: (Community & { _count: { posts: number } })[] = [];
  try {
    communities = await prisma.community.findMany({
      orderBy: [{ isGeneral: "desc" }, { name: "asc" }],
      include: { _count: { select: { posts: true } } },
    });
  } catch {
    // Database unavailable — empty list; the shell still renders.
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Communities</h1>
      <p className="text-sm text-slate-500 mt-1">
        Apni field ke like-minded students se milen — ya general counselling
        community mein discuss karen ke konsi degree karni hai. Har
        department ki apni community hai, plus general counselling community.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {communities.length === 0 ? (
          <p className="text-slate-500">
            Communities abhi load ho rahi hain — database setup ke baad yahan
            nazar aayengi.
          </p>
        ) : (
          communities.map((community) => (
          <Link
            key={community.id}
            href={`/communities/${community.slug}`}
            className="bg-white border rounded-xl p-5 hover:shadow block"
          >
            {community.isGeneral && (
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2 py-0.5 rounded">
                General
              </span>
            )}
            <h2 className="font-bold text-lg mt-2">{community.name}</h2>
            <p className="text-sm text-slate-500">{community.field}</p>
            <p className="text-sm mt-2">{community.description}</p>
            <p className="text-sm text-slate-400 mt-3">
              {community._count.posts} posts
            </p>
          </Link>
          ))
        )}
      </div>
      <p className="text-xs text-slate-400 mt-6">
        Har post par reply aur like kar sakte hain — kisi bhi post par click
        karen. Apni profile par click karke dekhen ke wo student kis
        university ka hai.
      </p>
    </div>
  );
}
