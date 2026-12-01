import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// POST /api/communities/[slug]/posts — post a message in a community
// (logged-in students only). Posts start `visible`; moderation
// (hidden) is a Phase 2 admin-area job.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  const { slug } = await params;
  const community = await prisma.community.findUnique({
    where: { slug },
    select: { id: true },
  });
  if (!community) {
    return NextResponse.json(
      { error: "Community not found." },
      { status: 404 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const postBody = typeof body.body === "string" ? body.body.trim() : "";
  if (!postBody || postBody.length > 2000) {
    return NextResponse.json(
      { error: "Post text is required (max 2000 characters)." },
      { status: 422 },
    );
  }

  const post = await prisma.communityPost.create({
    data: {
      communityId: community.id,
      userId: parseInt(session.user.id, 10),
      body: postBody,
      status: "visible",
    },
  });

  return NextResponse.json(
    { id: post.id, message: "Post add ho gaya!" },
    { status: 201 },
  );
}
