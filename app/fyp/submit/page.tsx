import { redirect } from "next/navigation";
import { auth } from "@/auth";
import FypForm from "./FypForm";

export default async function FypSubmitPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // Pre-fill university from the user's profile when known.
  const userUniversity = await import("@/lib/prisma").then(async (m) => {
    const user = await m.prisma.user.findUnique({
      where: { id: parseInt(session.user.id, 10) },
      select: { university: true },
    });
    return user?.university ?? "";
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Apna Final Year Project submit karen</h1>
      <p className="text-sm text-slate-500 mt-1">
        Aapka project review ke baad showcase mein live hoga — taake doosre
        students us se inspire hon aur us par mazeed kaam karen.
      </p>
      <FypForm defaultUniversity={userUniversity} />
    </div>
  );
}
