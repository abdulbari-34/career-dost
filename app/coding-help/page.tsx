import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import CodingForm from "./CodingForm";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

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

export default async function CodingHelpPage() {
  const session = await auth();

  const history = session?.user
    ? await prisma.errorHistory.findMany({
        where: { userId: parseInt(session.user.id, 10) },
        orderBy: { createdAt: "desc" },
        take: 10,
      })
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">
        Coding Help — Error ko Roman Urdu mein samjhen
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Code likhte hue error aaya? Error yahan paste karen — hum Roman Urdu
        mein samjhayenge ke error kyun aaya aur fix kya hai. Saath YouTube
        search keywords bhi milenge.
      </p>

      {session?.user ? (
        <CodingForm />
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded p-5 mt-6">
          <p>
            Error save karne aur history dekhne ke liye{" "}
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

      {session?.user && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Aapki recent history</h2>
            <Link
              href="/coding-help/history"
              className="text-sm text-emerald-700 underline"
            >
              Poori history →
            </Link>
          </div>
          {history.length === 0 ? (
            <p className="text-sm text-slate-500 mt-3">
              Abhi koi error save nahi hua.
            </p>
          ) : (
            history.map((item) => (
              <div key={item.id} className="bg-white border rounded p-4 mt-3">
                <pre className="text-sm bg-slate-100 rounded p-2 overflow-x-auto">
                  {item.errorText.length > 200
                    ? `${item.errorText.slice(0, 200)}…`
                    : item.errorText}
                </pre>
                <p className="text-xs text-slate-400 mt-2">
                  {timeAgo(item.createdAt)} ·{" "}
                  {item.language ?? "Language not given"} · {item.status}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
