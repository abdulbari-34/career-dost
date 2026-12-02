// Shared Degree field selection.
//
// The live database may lag behind schema.prisma (new columns arrive
// via a separately-applied migration). Selecting every scalar field
// explicitly — instead of Prisma's default "select all" — keeps Degree
// queries working when a newer column does not exist in the live table
// yet. Every query that reads Degree rows
// should use degreeScalarSelect instead of a bare findMany/findUnique.
//
// IMPORTANT: when the migration that adds a column has been applied,
// add the new field here so pages/APIs start returning it.
import { Prisma, type GuidanceContent, type Subject } from "@prisma/client";

export const degreeScalarSelect = {
  id: true,
  name: true,
  slug: true,
  level: true,
  faculty: true,
  department: true,
  major: true,
  universityId: true,
  durationText: true,
  totalCreditHours: true,
  eligibility: true,
  overview: true,
  fieldTags: true,
  salaryNote: true,
  jobsNote: true,
  scholarshipsNote: true,
  source: true,
  notes: true,
  isFeatured: true,
  status: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.DegreeSelect;

export type DegreeScalar = Prisma.DegreeGetPayload<{
  select: typeof degreeScalarSelect;
}>;

// Degree row + its relations. NOTE: do NOT build these from
// Prisma.DegreeGetPayload<{ select; include }> — that intersection
// pulls in the full model (including columns the live DB may not have
// yet). The scalar part is always DegreeScalar; relations are full
// rows because their tables are unchanged by the v2 migration.
export type DegreeWithRelations = DegreeScalar & {
  subjects: Subject[];
  guidanceContents: GuidanceContent[];
  // University is selected explicitly (id, name, slug, shortName only)
  // on the degree detail page; null when no university is attached.
  university: {
    id: number;
    name: string;
    slug: string;
    shortName: string | null;
  } | null;
};
