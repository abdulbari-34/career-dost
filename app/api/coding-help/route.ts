import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PENDING_EXPLANATION, suggestKeywords } from "@/lib/coding";
import { findKbEntry, youtubeSearchLinks } from "@/lib/error-kb";

// POST /api/coding-help — save the student's error and return a
// Roman-Urdu explanation + YouTube links.
//
// v2 BEHAVIOUR: common beginner errors are answered INSTANTLY from
// the curated knowledge base (lib/error-kb.ts — human-written Roman
// Urdu, never faked AI). Errors the KB does not cover keep the honest
// "AI explanation pending" state (Phase 2, Gemini API). Never show a
// fake explanation.
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json(
      { error: "Login required." },
      { status: 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const errorText =
    typeof body.error_text === "string" ? body.error_text : "";
  const codeSnippet =
    typeof body.code_snippet === "string" ? body.code_snippet : null;
  const language =
    typeof body.language === "string" ? body.language : null;

  if (!errorText.trim() || errorText.length > 5000) {
    return NextResponse.json(
      { error: "Error message is required (max 5000 characters)." },
      { status: 422 },
    );
  }
  if (codeSnippet && codeSnippet.length > 10000) {
    return NextResponse.json(
      { error: "Code snippet is too long (max 10000 characters)." },
      { status: 422 },
    );
  }
  if (language && language.length > 50) {
    return NextResponse.json(
      { error: "Language is too long (max 50 characters)." },
      { status: 422 },
    );
  }

  // 1. Curated KB first (instant, honest answer).
  const kb = findKbEntry(errorText);
  const keywords = kb
    ? kb.youtubeKeywords
    : suggestKeywords(errorText, language);
  const links = youtubeSearchLinks(keywords);

  const explanation = kb
    ? `${kb.explanation}\n\n--- Sahi code ---\n${kb.correctCode}\n\n--- Desi misaal ---\n${kb.desiExample}`
    : PENDING_EXPLANATION;

  const history = await prisma.errorHistory.create({
    data: {
      userId: parseInt(session.user.id, 10),
      errorText,
      codeSnippet,
      language: language ?? kb?.language ?? null,
      explanationRomanUrdu: explanation,
      youtubeKeywords: keywords,
      youtubeLinks: links,
      status: kb ? "explained" : "pending_ai",
    },
  });

  return NextResponse.json(
    {
      id: history.id,
      explanation: history.explanationRomanUrdu,
      keywords: history.youtubeKeywords,
      links,
      status: history.status,
      source: kb ? "kb" : "pending_ai",
      kbTitle: kb?.title ?? null,
      message: kb
        ? "Is error ka jawab humari guide se mil gaya!"
        : "Error save ho gaya. AI wazahat jald aa rahi hai.",
    },
    { status: 201 },
  );
}
