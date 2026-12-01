import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Avatar from "@/app/components/Avatar";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  if (!Number.isInteger(userId)) notFound();

  let user: {
    id: number;
    name: string;
    bio: string | null;
    avatarUrl: string | null;
    university: string | null;
    fieldOfStudy: string | null;
    educationLevel: string | null;
    currentSemester: number | null;
    createdAt: Date;
  } | null = null;
  let dbDown = false;
  try {
    user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        bio: true,
        avatarUrl: true,
        university: true,
        fieldOfStudy: true,
        educationLevel: true,
        currentSemester: true,
        createdAt: true,
      },
    });
  } catch {
    dbDown = true;
  }

  if (dbDown) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-amber-50 border border-amber-200 rounded p-6">
          <p className="font-semibold">Profile abhi load nahi ho raha.</p>
          <p className="text-sm mt-1">
            Database setup chal raha hai — thodi der mein dobara try karen.
          </p>
        </div>
      </div>
    );
  }

  if (!user) notFound();

  // Their approved FYPs (public showcase).
  let fyps: Array<{
    id: number;
    title: string;
    university: string;
    department: string;
    year: number | null;
  }> = [];
  try {
    fyps = await prisma.fyp.findMany({
      where: { userId: user.id, status: "approved" },
      select: {
        id: true,
        title: true,
        university: true,
        department: true,
        year: true,
      },
      orderBy: { createdAt: "desc" },
      take: 6,
    });
  } catch {
    // Database unavailable — empty list; the shell still renders.
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white border rounded p-6 flex items-center gap-4">
        <Avatar name={user.name} avatarUrl={user.avatarUrl} size="lg" />
        <div>
          <h1 className="font-bold text-2xl">{user.name}</h1>
          <p className="text-sm text-slate-500">
            {user.university ?? "University nahi likhi"}
            {user.fieldOfStudy ? ` · ${user.fieldOfStudy}` : ""}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {user.educationLevel
              ? `${user.educationLevel} · `
              : ""}
            {user.currentSemester
              ? `Semester ${user.currentSemester} · `
              : ""}
            Member since{" "}
            {user.createdAt.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {user.bio && (
        <div className="bg-white border rounded p-5 mt-4">
          <h2 className="font-bold mb-1">Bio</h2>
          <p className="text-sm whitespace-pre-line">{user.bio}</p>
        </div>
      )}

      <div className="bg-white border rounded p-5 mt-4">
        <h2 className="font-bold mb-2">Final Year Projects</h2>
        {fyps.length === 0 ? (
          <p className="text-sm text-slate-500">
            Is student ne abhi koi FYP showcase nahi kiya.
          </p>
        ) : (
          <ul className="space-y-2">
            {fyps.map((fyp) => (
              <li key={fyp.id}>
                <Link
                  href="/fyp"
                  className="text-emerald-700 underline text-sm font-semibold"
                >
                  {fyp.title}
                </Link>
                <span className="text-xs text-slate-500">
                  {" "}
                  · {fyp.university} · {fyp.department}
                  {fyp.year ? ` · ${fyp.year}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-6">
        <Link
          href="/communities"
          className="text-emerald-700 underline text-sm"
        >
          ← Communities
        </Link>
      </p>
    </div>
  );
}
