import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// POST /api/communities/[slug]/posts/[postId]/replies — reply to a
// post (logged-in students only). v2: complete community features.
export async function POST(
  request: Request,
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

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const replyBody = typeof body.body === "string" ? body.body.trim() : "";
  if (!replyBody || replyBody.length > 2000) {
    return NextResponse.json(
      { error: "Reply text is required (max 2000 characters)." },
      { status: 422 },
    );
  }

  const reply = await prisma.communityReply.create({
    data: {
      postId: postIdNum,
      userId: parseInt(session.user.id, 10),
      body: replyBody,
      status: "visible",
    },
  });

  return NextResponse.json(
    { id: reply.id, message: "Reply add ho gaya!" },
    { status: 201 },
  );
}
