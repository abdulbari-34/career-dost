import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PENDING_EXPLANATION, suggestKeywords } from "@/lib/coding";

// POST /api/coding-help — save the student's error and return the
// (placeholder, for now) Roman-Urdu explanation + YouTube keywords.
//
// PHASE 1 BEHAVIOUR (honest placeholder): the AI API is NOT wired
// yet, so the explanation is a clear placeholder and the row is
// stored as `pending_ai`. Once GEMINI_API_KEY is set, lib/coding.ts
// `explainViaAi()` generates the real explanation and marks the row
// `explained`. Never show a fake explanation.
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

  const history = await prisma.errorHistory.create({
    data: {
      userId: parseInt(session.user.id, 10),
      errorText,
      codeSnippet,
      language,
      explanationRomanUrdu: PENDING_EXPLANATION,
      youtubeKeywords: suggestKeywords(errorText, language),
      youtubeLinks: Prisma.DbNull, // filled by YouTube API in Phase 2
      status: "pending_ai",
    },
  });

  return NextResponse.json(
    {
      id: history.id,
      explanation: history.explanationRomanUrdu,
      keywords: history.youtubeKeywords,
      status: history.status,
      message: "Error save ho gaya. AI wazahat jald aa rahi hai.",
    },
    { status: 201 },
  );
}
