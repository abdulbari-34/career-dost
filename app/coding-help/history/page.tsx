import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 15;

export default async function CodingHistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? "1", 10) || 1);
  const userId = parseInt(session.user.id, 10);

  const [history, total] = await Promise.all([
    prisma.errorHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    }),
    prisma.errorHistory.count({ where: { userId } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Meri error history</h1>
      <p className="text-sm text-slate-500 mt-1">
        Jo errors aapne poochhe — aur unki wazahatein.
      </p>

      {history.length === 0 ? (
        <p className="text-slate-500 mt-6">
          Abhi koi error save nahi hua.{" "}
          <Link href="/coding-help" className="text-emerald-700 underline">
            Pehla error poochhen →
          </Link>
        </p>
      ) : (
        history.map((item) => {
          const keywords = Array.isArray(item.youtubeKeywords)
            ? (item.youtubeKeywords as string[])
            : [];
          const links = Array.isArray(item.youtubeLinks)
            ? (item.youtubeLinks as string[])
            : [];
          return (
            <div key={item.id} className="bg-white border rounded p-5 mt-4">
              <pre className="text-sm bg-slate-100 rounded p-3 overflow-x-auto">
                {item.errorText}
              </pre>
              {item.codeSnippet && (
                <pre className="text-sm bg-slate-50 border rounded p-3 mt-2 overflow-x-auto">
                  {item.codeSnippet}
                </pre>
              )}
              <h3 className="font-bold mt-3">Wazahat (Roman Urdu)</h3>
              <p className="text-sm mt-1 whitespace-pre-line">
                {item.explanationRomanUrdu ?? "—"}
              </p>
              {links.length > 0 ? (
                <>
                  <h3 className="font-bold mt-3">YouTube par seekhen</h3>
                  <ul className="list-disc list-inside text-sm mt-1">
                    {links.map((link, i) => (
                      <li key={link}>
                        <a
                          className="text-emerald-700 underline"
                          target="_blank"
                          rel="noopener"
                          href={link}
                        >
                          {keywords[i] ?? "YouTube par search karen"}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : keywords.length > 0 ? (
                <>
                  <h3 className="font-bold mt-3">YouTube keywords</h3>
                  <ul className="list-disc list-inside text-sm mt-1">
                    {keywords.map((keyword) => (
                      <li key={keyword}>
                        <a
                          className="text-emerald-700 underline"
                          target="_blank"
                          rel="noopener"
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(keyword)}`}
                        >
                          {keyword}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <p className="text-xs text-slate-400 mt-3">
                {item.createdAt.toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}{" "}
                · {item.language ?? "Language not given"} · {item.status}
              </p>
            </div>
          );
        })
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex gap-2">
          {page > 1 && (
            <Link
              href={`/coding-help/history?page=${page - 1}`}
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
              href={`/coding-help/history?page=${page + 1}`}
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
