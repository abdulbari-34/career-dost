/**
 * Coding helper — keyword suggestions + AI explanation placeholder.
 *
 * Ported from CodingHelperController in the Laravel build.
 *
 * PHASE 1 BEHAVIOUR (honest placeholder): the AI API is NOT wired yet,
 * so the explanation is a clear placeholder and the row is stored as
 * `pending_ai`. The student's error is still saved, and the history
 * page shows it. Once GEMINI_API_KEY is set, explainViaAi() below
 * generates the real Roman-Urdu explanation and marks the row
 * `explained`.
 */

/** Shown while the AI explanation is pending (never a fake explanation). */
export const PENDING_EXPLANATION =
  "AI wazahat jald aa rahi hai — abhi ye feature AI API se connect ho raha hai. Aapka error save ho gaya hai, aur jaisay hi explanation tayyar hogi, yehi history mein nazar ayegi. (AI explanation coming soon — this feature is being connected to the AI API. Your error has been saved.)";

/**
 * Very small keyword helper (no AI): pulls likely search terms from
 * the error text so the student can search YouTube right away.
 * Kept deliberately simple and transparent.
 */
export function suggestKeywords(
  errorText: string,
  language: string | null,
): string[] {
  const keywords: string[] = [];

  if (language) {
    keywords.push(`${language.toLowerCase()} error fix for beginners`);
  }

  // Common error families, matched by plain text (no AI involved).
  const families: Record<string, string> = {
    null: "null pointer exception explained",
    undefined: "undefined variable error fix",
    syntax: "syntax error fix for beginners",
    "index out of range": "index out of range error fix",
    "segmentation fault": "segmentation fault in C++ fix",
    import: "module import error fix",
    typeerror: "type error fix for beginners",
    indentationerror: "indentation error Python fix",
    "cannot find symbol": "cannot find symbol Java error fix",
  };

  const lower = errorText.toLowerCase();
  for (const [needle, keyword] of Object.entries(families)) {
    if (lower.includes(needle)) {
      keywords.push(keyword);
    }
  }

  if (keywords.length === 0) {
    keywords.push("programming error fix for beginners");
  }

  return [...new Set(keywords)].slice(0, 5);
}

/**
 * TODO (Phase 2): wire the Gemini API here.
 *
 * - Read GEMINI_API_KEY from env (never hard-code).
 * - Prompt (Roman Urdu): explain WHY this error happens and HOW to fix
 *   it, in simple Roman Urdu, for a beginner student.
 * - Derive 3–5 YouTube search keywords from the error + language.
 * - Cache YouTube API results per keyword set (quota is limited).
 * - On success: update the ErrorHistory row (explanationRomanUrdu,
 *   youtubeKeywords, youtubeLinks, status = "explained") — pass the row
 *   id in when wiring this up.
 * - On API failure: keep the row as pending_ai and log the error —
 *   never show a fake explanation.
 */
export async function explainViaAi(): Promise<void> {
  // Placeholder — implemented in Phase 2.
}
