import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// POST /api/communities/[slug]/posts/[postId]/like — toggle a like
// (logged-in students only). Returns the new state + like count.
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string; postId: string }> },
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  const { slug, postId } = await params;
  const postIdNum = parseInt(postId, 10);
  if (!Number.isInteger(postIdNum)) {
    return NextResponse.json({ error: "Invalid post." }, { status: 400 });
  }

  const post = await prisma.communityPost.findFirst({
    where: {
      id: postIdNum,
      status: "visible",
      community: { slug },
    },
    select: { id: true },
  });
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  const userId = parseInt(session.user.id, 10);
  const existing = await prisma.communityPostLike.findUnique({
    where: { postId_userId: { postId: postIdNum, userId } },
  });

  let liked: boolean;
  if (existing) {
    await prisma.communityPostLike.delete({ where: { id: existing.id } });
    liked = false;
  } else {
    await prisma.communityPostLike.create({
      data: { postId: postIdNum, userId },
    });
    liked = true;
  }

  const count = await prisma.communityPostLike.count({
    where: { postId: postIdNum },
  });

  return NextResponse.json({ liked, count });
}
