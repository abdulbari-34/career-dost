import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import FypForm from "./FypForm";

// Pages that read the database must render on request, not at build
// time — Hostinger builds the app before the database exists, so
// build-time prerendering must never touch Prisma.
export const dynamic = "force-dynamic";

export default async function FypSubmitPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  // Pre-fill university from the user's profile when known.
  let userUniversity = "";
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(session.user.id, 10) },
      select: { university: true },
    });
    userUniversity = user?.university ?? "";
  } catch {
    // Database unavailable — form still renders with empty defaults.
  }

  // v2 — university + department LISTS for the submit form (spec
  // page 7): universities from the HEC list, departments from the
  // MNSUAM degree data. Both render as selects with an "Other" option.
  let universities: string[] = [];
  let departments: string[] = [];
  try {
    const [unis, depts] = await Promise.all([
      prisma.university.findMany({
        where: { status: "active" },
        select: { name: true },
        orderBy: { name: "asc" },
      }),
      prisma.degree.findMany({
        where: { status: "active" },
        select: { department: true },
        distinct: ["department"],
        orderBy: { department: "asc" },
      }),
    ]);
    universities = unis.map((u) => u.name);
    departments = depts
      .map((d) => d.department)
      .filter((d): d is string => Boolean(d));
  } catch {
    // Database unavailable — selects fall back to free text.
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Apna Final Year Project submit karen</h1>
      <p className="text-sm text-slate-500 mt-1">
        Aapka project review ke baad showcase mein live hoga — taake doosre
        students us se inspire hon aur us par mazeed kaam karen.
      </p>
      <FypForm
        defaultUniversity={userUniversity}
        universities={universities}
        departments={departments}
      />
    </div>
  );
}
