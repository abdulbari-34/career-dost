import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Avatar from "@/app/components/Avatar";
import ProfileForm from "./ProfileForm";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function MyProfilePage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  let user: {
    id: number;
    name: string;
    email: string;
    bio: string | null;
    avatarUrl: string | null;
    university: string | null;
    fieldOfStudy: string | null;
    educationLevel: string | null;
    currentSemester: number | null;
    createdAt: Date;
  } | null = null;
  try {
    user = await prisma.user.findUnique({
      where: { id: parseInt(session.user.id, 10) },
      select: {
        id: true,
        name: true,
        email: true,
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
    // Database unavailable — the page shows a message.
  }

  if (!user) {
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

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Meri Profile</h1>
      <p className="text-sm text-slate-500 mt-1">
        Ye profile community posts aur FYP showcase mein nazar ayegi. Email
        kabhi public nahi hota — sirf FYP par contact ke liye dikhaya jata
        hai.
      </p>

      <div className="bg-white border rounded p-6 mt-6 flex items-center gap-4">
        <Avatar name={user.name} avatarUrl={user.avatarUrl} size="lg" />
        <div>
          <p className="font-bold text-lg">{user.name}</p>
          <p className="text-sm text-slate-500">{user.email}</p>
          <p className="text-sm text-slate-500">
            {user.university ?? "University nahi likhi"}
            {user.fieldOfStudy ? ` · ${user.fieldOfStudy}` : ""}
          </p>
          <Link
            href={`/profile/${user.id}`}
            className="text-emerald-700 underline text-sm"
          >
            Public profile dekhen →
          </Link>
        </div>
      </div>

      <ProfileForm
        initial={{
          name: user.name,
          bio: user.bio ?? "",
          avatarUrl: user.avatarUrl ?? "",
          university: user.university ?? "",
          fieldOfStudy: user.fieldOfStudy ?? "",
          educationLevel: user.educationLevel ?? "",
          currentSemester: user.currentSemester
            ? String(user.currentSemester)
            : "",
        }}
      />
    </div>
  );
}
