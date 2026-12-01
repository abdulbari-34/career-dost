/**
 * Career Dost — database seed (Prisma).
 *
 * Ported EXACTLY from the Laravel seeders in ~/workspace/career-dost/
 * (database/seeders/DegreeSeeder.php, SubjectSeeder.php,
 * CommunitySeeder.php, GuidanceSeeder.php, DatabaseSeeder.php).
 *
 * Source: MNSUAM Undergraduate + Postgraduate Prospectuses 2025-26.
 *
 * RULES FOLLOWED HERE (same as the Laravel build):
 * - Names, faculties, departments, levels and durations come ONLY from
 *   the prospectus. Where the prospectus does not state a value
 *   (e.g. most UG credit hours), the column is NULL — never guessed.
 * - Salary / jobs / scholarship notes stay NULL until verified.
 *   The UI renders "TBD — verify before publish" for nulls.
 * - The 2 Livestock Assistant diplomas are NOT degrees and are NOT seeded.
 * - Undergraduate course rows are NOT seeded (UG tables in the prospectus
 *   are embedded images, not text). The only course rows are the PG
 *   Institute of Computing MS/PhD CS courses, printed as full tables.
 *
 * Run: `npm run prisma:seed` (or `npx prisma db seed`).
 * Requires DATABASE_URL to point at a reachable MySQL database.
 */

import { PrismaClient } from "@prisma/client";
import { HEC_UNIVERSITIES } from "./hec-universities-data";

const prisma = new PrismaClient();

/**
 * Laravel Str::slug() equivalent: ASCII transliteration, lowercase,
 * "@" becomes "at", every run of non-alphanumeric chars becomes "-".
 */
function slugify(value: string): string {
  const ascii = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
  return ascii
    .toLowerCase()
    .replace(/@/g, " at ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type DegreeRow = {
  name: string;
  slug: string;
  level: string;
  faculty: string | null;
  department: string | null;
  major: string | null;
  durationText: string | null;
  totalCreditHours: number | null;
  eligibility: string | null;
  overview: string | null;
  fieldTags: string[];
  salaryNote: string | null;
  jobsNote: string | null;
  scholarshipsNote: string | null;
  source: string;
  notes: string | null;
  isFeatured: boolean;
  status: string;
};

/**
 * Build an undergraduate degree row (mirrors DegreeSeeder::ug()).
 * Duration is left null unless the prospectus states it; the note
 * explains what the source does (and does not) say.
 */
function ug(
  name: string,
  faculty: string,
  department: string,
  major: string | null,
  tags: string[],
  notes: string | null = null,
  featured = false,
  creditHours: number | null = null,
  durationText: string | null = null,
): DegreeRow {
  // "8 semesters" is only set when the prospectus/Regulations state it.
  // FA&ES + FF&HS rows pass no duration (null) — see the notes.
  if (durationText === null && (notes ?? "").includes("8 semesters")) {
    durationText = "8 semesters";
  }

  return {
    name,
    slug: slugify(name + (major ? ` ${major}` : "")),
    level: "undergraduate",
    faculty,
    department,
    major,
    durationText,
    totalCreditHours: creditHours,
    eligibility: null, // not in the extracted text in compact form
    overview: null, // written by the content team (Phase 1)
    fieldTags: tags,
    salaryNote: null, // TBD — verify before publish
    jobsNote: null, // TBD — verify before publish
    scholarshipsNote: null, // TBD — verify before publish
    source: "MNSUAM Prospectus 2025-26",
    notes,
    isFeatured: featured,
    status: "active",
  };
}

/**
 * Build a postgraduate degree row (mirrors DegreeSeeder::pg()).
 * Masters: 4–8 semesters, 30 CrH (per PG Statutes), except where noted.
 * PhD: 8–16 semesters, min. 18 CrH coursework (total left null).
 */
function pg(
  name: string,
  faculty: string,
  department: string,
  tags: string[],
  isPhd = false,
  notes: string | null = null,
): DegreeRow {
  const eligibility = isPhd
    ? "MS/MPhil (18 years) in relevant subject; CGPA ≥3.00; GRE/HAT ≥60% or MNS-UAM subject test ≥70%; research proposal."
    : "16 years education in relevant field; ≥2nd Division / CGPA 2.50; GRE/HAT or MNS-UAM entry test ≥50%.";

  // Agricultural Extension states "As per HEC policy" instead of a number.
  const creditHours = name.includes("Agricultural Extension")
    ? null
    : isPhd
      ? null
      : 30;
  if (isPhd && notes === null) {
    notes = "Min. 18 CrH coursework (PG Statutes).";
  }

  return {
    name,
    slug: slugify(name),
    level: "postgraduate",
    faculty,
    department,
    major: null,
    durationText: isPhd ? "8–16 semesters" : "4–8 semesters",
    totalCreditHours: creditHours,
    eligibility,
    overview: null, // written by the content team (Phase 1)
    fieldTags: tags,
    salaryNote: null, // TBD — verify before publish
    jobsNote: null, // TBD — verify before publish
    scholarshipsNote: null, // TBD — verify before publish
    source: "MNSUAM Prospectus 2025-26",
    notes,
    isFeatured: false,
    status: "active",
  };
}

const FAES = "Faculty of Agriculture & Environmental Sciences";
const FFHS = "Faculty of Food and Home Sciences";
const FSSH = "Faculty of Social Sciences & Humanities";
const IOC = "Institute of Computing";
const FABET_UG = "Faculty of Agricultural Biosystems Engineering & Technology";
const FABET_PG = "Faculty of Agricultural, Biosystems Engineering & Technology";
const FVAS = "Faculty of Veterinary and Animal Sciences";

const degrees: DegreeRow[] = [
  // ---------------------------------------------------------------
  // UNDERGRADUATE — Faculty of Agriculture & Environmental Sciences
  // B.Sc. (Hons.) Agriculture majors (durations not stated in text)
  // ---------------------------------------------------------------
  ug("B.Sc. (Hons.) Agriculture", FAES, "Department of Agronomy", "Agronomy", ["agriculture", "crops", "farming", "field-work"], "Scheme covers Semesters I–VIII (common I–IV + major V–VIII); duration not stated in text.", true),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Department of Horticulture", "Horticulture", ["agriculture", "plants", "fruits", "gardening"], "Scheme covers Semesters I–VIII; duration not stated in text."),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Department of Horticulture", "Forestry", ["agriculture", "forest", "environment", "nature"], "Major initiated 2023; works under the umbrella of Department of Horticulture (prospectus p. 41). Duration not stated in text."),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Department of Soil and Environmental Sciences", "Soil Science", ["agriculture", "soil", "environment", "science"], "Scheme covers Semesters I–VIII; duration not stated in text."),
  ug("B.Sc. (Hons.) Environmental Science", FAES, "Department of Soil and Environmental Sciences", "Environmental Science", ["environment", "science", "climate"], 'Also scheme-labelled "B.Sc. (Hons.) Agriculture, Major: ENVIRONMENTAL SCIENCE" (pp. 77–78). Duration not stated in text.'),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Institute of Plant Breeding and Biotechnology", "Plant Breeding and Biotechnology", ["agriculture", "plants", "biotech", "genetics", "research"], 'Scheme heading says "PLANT BREEDING AND BIOTECHNOLOGY"; institute text says "Plant Breeding and Genetics". Duration not stated in text.'),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Institute of Plant Breeding and Biotechnology", "Seed Science and Technology", ["agriculture", "seeds", "plants", "technology"], "Scheme covers Semesters I–VIII; duration not stated in text."),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Institute of Plant Breeding and Biotechnology", "Biotechnology", ["biotech", "science", "research", "lab"], "Scheme covers Semesters I–VIII; duration not stated in text."),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Institute of Plant Protection", "Entomology", ["agriculture", "insects", "science", "research"], "Scheme covers Semesters I–VIII; duration not stated in text."),
  ug("B.Sc. (Hons.) Agriculture", FAES, "Institute of Plant Protection", "Plant Pathology", ["agriculture", "plants", "disease", "science"], "Scheme covers Semesters I–VIII; duration not stated in text."),

  // ---------------------------------------------------------------
  // UNDERGRADUATE — Faculty of Food and Home Sciences
  // ---------------------------------------------------------------
  ug("B.Sc. (Hons.) Food Science and Technology", FFHS, "Department of Food Science and Technology", null, ["food", "science", "technology"], "Duration not stated in text."),
  ug("B.Sc. (Hons.) Human Nutrition and Dietetics", FFHS, "Department of Human Nutrition and Dietetics", null, ["health", "nutrition", "food", "science"], "Duration not stated in text."),
  ug("B.Sc. (Hons.) Home Economics", FFHS, "Department of Home Sciences", null, ["home", "design", "management", "family"], "Five major tracks (Semesters V–VIII): Textile and Clothing, Human Development and Family Study, Art & Design, Interior and Environmental Design, Resource and Facility Management. Duration not stated in text."),

  // ---------------------------------------------------------------
  // UNDERGRADUATE — Faculty of Social Sciences & Humanities
  // ---------------------------------------------------------------
  ug("B.Sc. (Hons.) Agricultural and Resource Economics", FSSH, "Department of Agricultural and Resource Economics", null, ["economics", "agriculture", "business", "finance"], "8 semesters (scheme: Semester I–VIII); minimum 8 semesters per Regulations Statute 2(i)."),
  ug("BS Sociology", FSSH, "Department of Agricultural and Resource Economics", null, ["society", "people", "research", "social"], "8 semesters (scheme: Semester I–VIII). Note: BS Sociology is NOT named in the Regulations 8-semester list (possible omission in the prospectus)."),
  ug("B.Sc. (Hons.) Agriculture", FSSH, "Department of Agricultural and Resource Economics", "Agricultural and Resource Economics", ["economics", "agriculture", "business", "finance"], "Major track — scheme Semesters V–VIII only. May be the same programme as the standalone B.Sc. (Hons.) Agricultural and Resource Economics above; the text does not resolve this."),
  ug("B.Sc. (Hons.) Agriculture", FSSH, "Department of Agricultural and Resource Economics", "Farm Management", ["agriculture", "business", "management", "farming"], "Major track — scheme Semesters V–VIII only."),
  ug("BBA Agribusiness", FSSH, "Department of Agribusiness and Entrepreneurship Development", null, ["business", "agriculture", "management", "entrepreneurship"], "8 semesters; minimum 8 semesters per Regulations Statute 2(i)."),

  // ---------------------------------------------------------------
  // UNDERGRADUATE — Institute of Computing (launch track)
  // ---------------------------------------------------------------
  ug("BS Computer Science", IOC, "Institute of Computing", null, ["computers", "programming", "coding", "technology"], "8 semesters; minimum 8 semesters per Regulations Statute 2(i). Launch track for Career Dost Phase 1.", true),
  ug("BS Information Technology", IOC, "Institute of Computing", null, ["computers", "technology", "networks", "it"], "8 semesters; minimum 8 semesters per Regulations Statute 2(i)."),
  ug("BS Data Science", IOC, "Institute of Computing", null, ["computers", "data", "statistics", "ai"], '8 semesters; minimum 8 semesters per Regulations Statute 2(i). Written "BS DATA SCIECNE" in the source.'),

  // ---------------------------------------------------------------
  // UNDERGRADUATE — Faculty of Agricultural Biosystems Engineering & Technology
  // ---------------------------------------------------------------
  ug("B.Sc. Agro Industrial Engineering Technology", FABET_UG, "Department of Agricultural Engineering", null, ["engineering", "technology", "industry"], "4 years / 8 semesters. Launched Winter 2018, recognised by NTC. No scheme section in the extracted text (pp. 152–157 are blank/image pages).", false, null, "4 years (8 semesters)"),
  ug("B.Sc. Agricultural Engineering", FABET_UG, "Department of Agricultural Engineering", null, ["engineering", "agriculture", "machines", "technology"], "8 semesters; 144 credit hours (Regulations, item 19). Launched Winter 2024, accredited by PEC.", false, 144),

  // ---------------------------------------------------------------
  // UNDERGRADUATE — Faculty of Veterinary and Animal Sciences
  // ---------------------------------------------------------------
  ug("B.Sc. (Hons.) Poultry Sciences", FVAS, "Department of Poultry Science", null, ["animals", "poultry", "agriculture", "farming"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("B.Sc. (Hons.) Animal Sciences", FVAS, "Department of Animal and Dairy Sciences", null, ["animals", "agriculture", "farming"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("BS Zoology", FVAS, "Department of Zoology, Wildlife and Fisheries", null, ["animals", "biology", "science", "research"], "4 years (8 semesters). Also offered at Jalalpur Pirwala campus (same degree).", false, null, "4 years (8 semesters)"),
  ug("BS Microbiology", FVAS, "Department of Pathobiology and Biomedical Sciences", null, ["science", "lab", "biology", "research"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("BS Biochemistry", FVAS, "Department of Biochemistry and Biotechnology", null, ["science", "chemistry", "biology", "lab"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("BS Biotechnology", FVAS, "Department of Biochemistry and Biotechnology", null, ["biotech", "science", "research", "lab"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("BS Medical Laboratory Technology", FVAS, "Department of Pathobiology and Biomedical Sciences", null, ["health", "lab", "medical", "science"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
  ug("BS Public Health", FVAS, "Department of Pathobiology and Biomedical Sciences", null, ["health", "community", "medical", "science"], "4 years (8 semesters); minimum 8 semesters per Regulations Statute 2(i).", false, null, "4 years (8 semesters)"),
];

const pgDegrees: DegreeRow[] = [
  // ---------------------------------------------------------------
  // POSTGRADUATE — Faculty of Agriculture & Environmental Sciences
  // Durations/credit hours per PG Statutes: masters 4–8 sem, 30 CrH;
  // PhD 8–16 sem, min. 18 CrH coursework.
  // ---------------------------------------------------------------
  pg("MSc (Hons.) Plant Breeding & Genetics", FAES, "Institute of Plant Breeding & Biotechnology", ["agriculture", "plants", "genetics", "research"]),
  pg("PhD Plant Breeding & Genetics", FAES, "Institute of Plant Breeding & Biotechnology", ["agriculture", "plants", "genetics", "research"], true),
  pg("MSc (Hons.) Seed Science and Technology", FAES, "Institute of Plant Breeding & Biotechnology", ["agriculture", "seeds", "plants", "technology"]),
  pg("PhD Seed Science and Technology", FAES, "Institute of Plant Breeding & Biotechnology", ["agriculture", "seeds", "plants", "technology"], true),
  pg("MSc (Hons.) Biotechnology", FAES, "Institute of Plant Breeding & Biotechnology", ["biotech", "science", "research", "lab"]),
  pg("PhD Biotechnology", FAES, "Institute of Plant Breeding & Biotechnology", ["biotech", "science", "research", "lab"], true),
  pg("MSc (Hons.) Plant Pathology", FAES, "Institute of Plant Protection", ["agriculture", "plants", "disease", "science"]),
  pg("PhD Plant Pathology", FAES, "Institute of Plant Protection", ["agriculture", "plants", "disease", "science"], true),
  pg("MSc (Hons.) Entomology", FAES, "Institute of Plant Protection", ["agriculture", "insects", "science", "research"]),
  pg("PhD Entomology", FAES, "Institute of Plant Protection", ["agriculture", "insects", "science", "research"], true),
  pg("MSc (Hons.) Agronomy", FAES, "Department of Agronomy", ["agriculture", "crops", "farming", "field-work"]),
  pg("PhD Agronomy", FAES, "Department of Agronomy", ["agriculture", "crops", "farming", "field-work"], true),
  pg("MSc (Hons.) Weed Science", FAES, "Department of Agronomy", ["agriculture", "crops", "weeds", "science"], false, "No PhD in Weed Science is listed in the prospectus."),
  pg("MSc (Hons.) Horticulture", FAES, "Department of Horticulture", ["agriculture", "plants", "fruits", "gardening"]),
  pg("PhD Horticulture", FAES, "Department of Horticulture", ["agriculture", "plants", "fruits", "gardening"], true),
  pg("MSc (Hons.) Postharvest Management Technology", FAES, "Department of Horticulture", ["agriculture", "food", "storage", "technology"], false, "Faculty/department not stated in the prospectus slice; grouped here as a horticulture-adjacent FA&ES subject — attribution to be confirmed."),
  pg("MSc (Hons.) Soil Science", FAES, "Department of Soil & Environmental Sciences", ["agriculture", "soil", "environment", "science"]),
  pg("PhD Soil Science", FAES, "Department of Soil & Environmental Sciences", ["agriculture", "soil", "environment", "science"], true),
  pg("MSc (Hons.) Climate Change", FAES, "Department of Soil & Environmental Sciences", ["environment", "climate", "science"], false, "Joint venture with different departments of the university. No PhD in Climate Change is listed."),
  pg("MSc (Hons.) Food Science & Technology", FAES, "Department of Food Sciences and Technology", ["food", "science", "technology"], false, "Faculty attribution uncertain in the prospectus slice (FA&ES overview lists the department; a separate Faculty of Food and Home Sciences also exists) — to be confirmed."),
  pg("PhD Food Science & Technology", FAES, "Department of Food Sciences and Technology", ["food", "science", "technology"], true, "Faculty attribution uncertain — see MSc note."),

  // ---------------------------------------------------------------
  // POSTGRADUATE — Faculty of Social Sciences & Humanities
  // ---------------------------------------------------------------
  pg("MSc (Hons.) Agriculture Economics", FSSH, "Department of Agricultural and Resource Economics", ["economics", "agriculture", "business", "finance"]),
  pg("PhD Agriculture Economics", FSSH, "Department of Agricultural and Resource Economics", ["economics", "agriculture", "business", "finance"], true),
  pg("MS (Management — Agribusiness Specialization)", FSSH, "Department of Agribusiness and Entrepreneurship Development", ["business", "agriculture", "management", "entrepreneurship"]),
  pg("MBA (Regular)", FSSH, "Department of Agribusiness and Entrepreneurship Development", ["business", "management", "entrepreneurship", "finance"]),
  pg("MBA Executive", FSSH, "Department of Agribusiness and Entrepreneurship Development", ["business", "management", "entrepreneurship", "finance"], false, "Weekend programme; at least one year working experience required."),
  pg("MSc (Hons.) Agricultural Extension", FSSH, "Department of Outreach and Continuing Education", ["agriculture", "extension", "community", "education"], false, 'Total Credit Hours: "As per HEC policy" (as printed — no number substituted). No PhD in Agricultural Extension is listed.'),

  // ---------------------------------------------------------------
  // POSTGRADUATE — Institute of Computing
  // ---------------------------------------------------------------
  pg("MS Computer Science", IOC, "Institute of Computing", ["computers", "programming", "coding", "technology", "ai"]),
  pg("PhD Computer Science", IOC, "Institute of Computing", ["computers", "programming", "coding", "technology", "ai"], true),

  // ---------------------------------------------------------------
  // POSTGRADUATE — Faculty of Veterinary and Animal Sciences
  // ---------------------------------------------------------------
  pg("MS Poultry Science", FVAS, "Department of Poultry Science", ["animals", "poultry", "agriculture", "farming"]),
  pg("PhD Zoology", FVAS, "Department of Zoology, Wildlife and Fisheries", ["animals", "biology", "science", "research"], true, "Zoology is the only PhD-only subject in the prospectus (no master's in Zoology listed)."),

  // ---------------------------------------------------------------
  // POSTGRADUATE — Faculty of Food and Home Sciences
  // ---------------------------------------------------------------
  pg("MSc (Hons.) Human Nutrition and Dietetics", FFHS, "Department of Human Nutrition and Dietetics", ["health", "nutrition", "food", "science"], false, "Faculty attribution inferred, not stated in the prospectus slice — to be confirmed."),
  pg("PhD Human Nutrition and Dietetics", FFHS, "Department of Human Nutrition and Dietetics", ["health", "nutrition", "food", "science"], true, "Faculty attribution inferred — to be confirmed."),

  // ---------------------------------------------------------------
  // POSTGRADUATE — Faculty of Agricultural, Biosystems Engineering & Technology
  // ---------------------------------------------------------------
  pg("MSc (Hons.) Agro-Industrial Engineering Technology", FABET_PG, "Department of Agricultural Engineering", ["engineering", "technology", "industry"], false, "Faculty attribution inferred from the engineering nature of the subject — to be confirmed."),
  pg("MSc (Hons.) Energy System Engineering", FABET_PG, "Department of Agricultural Engineering", ["engineering", "energy", "technology"], false, 'Eligibility text calls it "Energy Systems Engineering" (spelling variant in source). No PhD in this subject is listed.'),
  pg("MSc (Hons.) Agricultural Engineering", FABET_PG, "Department of Agricultural Engineering", ["engineering", "agriculture", "machines", "technology"], false, "No PhD in Agricultural Engineering is listed."),
];

const allDegrees: DegreeRow[] = [...degrees, ...pgDegrees];

// ---------------------------------------------------------------
// Subjects — the ONLY course rows seeded in Phase 1: the Institute
// of Computing MS / PhD Computer Science table, printed in full in
// the MNSUAM Postgraduate Prospectus 2025-26 (flat list, no semester
// split — `semester` is therefore null for every row).
//
// Source notes preserved verbatim:
// - CS-712 is core for the PhD in Computer Science.
// - CS-701, CS-702, CS-703, CS-705, CS-707 are core for MS Computer Science.
// - CS-718 does NOT exist in the source (numbering jumps 717 → 719).
// - Credit hours are stored as the integer total; the "(3-0)" split is
//   kept in `notes` exactly as printed.
// - The prospectus prints ONE shared table for MS + PhD CS, so the same
//   19 rows are seeded under both degrees.
// ---------------------------------------------------------------
const csCourses: Array<[string, string, number, string]> = [
  ["CS-701", "Advanced Analysis of Algorithms", 3, "3(3-0) as printed. Core for MS CS."],
  ["CS-702", "Advanced Operating Systems", 3, "3(3-0) as printed. Core for MS CS."],
  ["CS-703", "Theory of Programming Languages", 3, "3(3-0) as printed. Core for MS CS."],
  ["CS-704", "Research Methodology", 3, "3(3-0) as printed."],
  ["CS-705", "Advanced Computer Architecture", 3, "3(3-0) as printed. Core for MS CS."],
  ["CS-706", "Machine Learning", 3, "3(2-1) as printed."],
  ["CS-707", "Advanced Theory of Automata", 3, "3(3-0) as printed. Core for MS CS."],
  ["CS-708", "Emerging Trends in Big Data Analytics", 3, "3(3-0) as printed."],
  ["CS-709", "Computer Vision", 3, "3(2-1) as printed."],
  ["CS-710", "Advance Topics in Deep Learning", 3, "3(2-1) as printed."],
  ["CS-711", "Complexity of Computation", 3, "3(3-0) as printed."],
  ["CS-712", "Advanced Computer Modeling and Simulation", 3, "3(3-0) as printed. Core for PhD CS."],
  ["CS-713", "Advanced Machine Vision Approaches", 3, "3(2-1) as printed."],
  ["CS-714", "Business Intelligence and Analytics", 3, "3(2-1) as printed."],
  ["CS-715", "Remote Sensing and GIS Application in Agriculture", 3, "3(2-1) as printed."],
  ["CS-716", "Advanced Pattern Recognition", 3, "3(2-1) as printed."],
  ["CS-717", "Advanced Information Retrieval", 3, "3(3-0) as printed."],
  // NOTE: CS-718 does not exist in the source — numbering jumps 717 → 719.
  ["CS-719", "Special Problem", 1, "1(1-0) as printed."],
  ["CS-720", "Seminar", 1, "1(1-0) as printed."],
];

// v2 — Universities: all 286 HEC-recognised universities, from the
// generated data file (prisma/hec-universities-data.ts, source:
// HEC official recognised list, retrieved 2026-12-01). MNSUAM is the
// only entry enriched with extra verified facts (website, est. 2012).
const universities = HEC_UNIVERSITIES.map((u) => ({
  name: u.name,
  slug: u.slug,
  shortName: u.shortName,
  province: u.province,
  type: u.type,
  city: u.city,
  website: u.website,
  establishedYear: u.establishedYear,
  description: u.description,
  status: "active",
}));

// ---------------------------------------------------------------
// Communities — starter communities (Phase 1).
// v2: one community per department (the user asked for a community
// for every department). Departments are the MNSUAM departments from
// the prospectus (spelling normalised: "and" instead of "&").
// ---------------------------------------------------------------
const communities = [
  {
    name: "General Counselling",
    slug: slugify("General Counselling"),
    field: "General",
    description:
      "Abhi tak decide nahi kar paye ke konsi degree karni hai? Yahan sab students discuss karte hain — konsi degree, kyun, aur kya faide. (Haven't chosen a field yet? Discuss which degree to pick and why.)",
    isGeneral: true,
  },
  {
    name: "BS Computer Science",
    slug: slugify("BS Computer Science"),
    field: "Computer Science",
    description:
      "BS CS students ki community — programming, semester help, coding errors aur projects par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Agriculture",
    slug: slugify("Agriculture"),
    field: "Agriculture",
    description:
      "Agriculture students ki community — B.Sc. (Hons.) Agriculture ke tamam majors: Agronomy, Horticulture, Soil Science aur baaki.",
    isGeneral: false,
  },
  // --- v2: one community per department ---
  {
    name: "Institute of Computing",
    slug: slugify("Institute of Computing"),
    field: "Computer Science",
    description:
      "Institute of Computing ki community — BS CS, BS IT aur BS Data Science ke students: programming, semester help aur projects.",
    isGeneral: false,
  },
  {
    name: "Department of Agronomy",
    slug: slugify("Department of Agronomy"),
    field: "Agriculture",
    description:
      "Agronomy department ki community — faslein, crop management aur field experience par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Horticulture",
    slug: slugify("Department of Horticulture"),
    field: "Agriculture",
    description:
      "Horticulture department ki community — phal, sabziyan, phool aur baghbani (gardening) par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Soil and Environmental Sciences",
    slug: slugify("Department of Soil and Environmental Sciences"),
    field: "Agriculture & Environment",
    description:
      "Soil aur Environmental Sciences ki community — mitti, climate aur environment par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Institute of Plant Breeding and Biotechnology",
    slug: slugify("Institute of Plant Breeding and Biotechnology"),
    field: "Agriculture",
    description:
      "Plant Breeding aur Biotechnology ki community — beej, genetics aur research par discussion.",
    isGeneral: false,
  },
  {
    name: "Institute of Plant Protection",
    slug: slugify("Institute of Plant Protection"),
    field: "Agriculture",
    description:
      "Plant Protection ki community — Entomology aur Plant Pathology: keeron aur podon ki beemariyon par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Food Science and Technology",
    slug: slugify("Department of Food Science and Technology"),
    field: "Food Science",
    description:
      "Food Science and Technology ki community — khana, food processing aur food safety par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Human Nutrition and Dietetics",
    slug: slugify("Department of Human Nutrition and Dietetics"),
    field: "Nutrition & Health",
    description:
      "Human Nutrition aur Dietetics ki community — sehat, ghiza aur diet par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Home Sciences",
    slug: slugify("Department of Home Sciences"),
    field: "Home Sciences",
    description:
      "Home Sciences ki community — textile, interior design, human development aur family studies par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Agricultural and Resource Economics",
    slug: slugify("Department of Agricultural and Resource Economics"),
    field: "Economics",
    description:
      "Agricultural and Resource Economics ki community — zaraat ki maeeshat (economics), farm management aur policy par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Agribusiness and Entrepreneurship Development",
    slug: slugify("Department of Agribusiness and Entrepreneurship Development"),
    field: "Business",
    description:
      "Agribusiness aur Entrepreneurship ki community — BBA, business ideas aur startups par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Agricultural Engineering",
    slug: slugify("Department of Agricultural Engineering"),
    field: "Engineering",
    description:
      "Agricultural Engineering ki community — machines, irrigation aur agro-industrial technology par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Poultry Science",
    slug: slugify("Department of Poultry Science"),
    field: "Animal Sciences",
    description:
      "Poultry Science ki community — murghi palna (poultry farming) aur poultry industry par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Animal and Dairy Sciences",
    slug: slugify("Department of Animal and Dairy Sciences"),
    field: "Animal Sciences",
    description:
      "Animal aur Dairy Sciences ki community — maweshi, doodh (dairy) aur animal farming par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Zoology, Wildlife and Fisheries",
    slug: slugify("Department of Zoology, Wildlife and Fisheries"),
    field: "Zoology",
    description:
      "Zoology, Wildlife aur Fisheries ki community — janwar, wildlife aur machli palna (fisheries) par discussion.",
    isGeneral: false,
  },
  {
    name: "Department of Pathobiology and Biomedical Sciences",
    slug: slugify("Department of Pathobiology and Biomedical Sciences"),
    field: "Health Sciences",
    description:
      "Pathobiology aur Biomedical Sciences ki community — MLT, Public Health aur Microbiology ke students ke liye.",
    isGeneral: false,
  },
  {
    name: "Department of Biochemistry and Biotechnology",
    slug: slugify("Department of Biochemistry and Biotechnology"),
    field: "Biotechnology",
    description:
      "Biochemistry aur Biotechnology ki community — lab science, biotech aur research par baat cheet.",
    isGeneral: false,
  },
  {
    name: "Department of Outreach and Continuing Education",
    slug: slugify("Department of Outreach and Continuing Education"),
    field: "Education",
    description:
      "Outreach aur Continuing Education ki community — agricultural extension aur community education par discussion.",
    isGeneral: false,
  },
];

// ---------------------------------------------------------------
// Sample FYPs (v2 — the user explicitly asked for 4–5 dummy/sample
// projects). These are CLEARLY marked as samples in the UI; they
// exist so the showcase is not empty on day one. Attached to a
// "Career Dost Team" sample account (sample@careerdost.pk).
// ---------------------------------------------------------------
const sampleFyps = [
  {
    university: "MNSUAM",
    department: "Institute of Computing",
    title: "Smart Irrigation System (IoT)",
    description:
      "Sample project: mitti ki nami (soil moisture) ko sensor se naap kar khud-bakhud pani dene wala system — kisan ka pani bachta hai aur fasal behtar hoti hai. Arduino + soil moisture sensor + mobile app. (Sample project — asli student project nahi hai.)",
    year: 2025,
  },
  {
    university: "MNSUAM",
    department: "Institute of Computing",
    title: "Crop Disease Detection with Image Processing",
    description:
      "Sample project: poday ke patte ki photo se beemari pehchanne wali app — kisan photo khenche, app bataye ke konsi beemari hai aur ilaj kya hai. Python + image classification. (Sample project — asli student project nahi hai.)",
    year: 2025,
  },
  {
    university: "MNSUAM",
    department: "Institute of Computing",
    title: "Student Attendance via Face Recognition",
    description:
      "Sample project: class mein haazri (attendance) chehre se lagane wala system — teacher ko register bharne ki zaroorat nahi. Python + OpenCV. (Sample project — asli student project nahi hai.)",
    year: 2024,
  },
  {
    university: "MNSUAM",
    department: "Department of Food Science and Technology",
    title: "Low-Cost Food Preservation Tracker",
    description:
      "Sample project: ghar ya chhote business ke liye khane ki cheezon ki expiry track karne wali app — zaya hone se pehle alert de. (Sample project — asli student project nahi hai.)",
    year: 2024,
  },
  {
    university: "MNSUAM",
    department: "Department of Agronomy",
    title: "Fertilizer Recommendation Tool for Farmers",
    description:
      "Sample project: mitti ki report aur fasal dekh kar konsi khaad (fertilizer) kitni deni hai, ye batane wala simple tool — kisan ki cost kam, paidawar zyada. (Sample project — asli student project nahi hai.)",
    year: 2025,
  },
];

// ---------------------------------------------------------------
// Guidance — one starter article (EDITORIAL starter content, not
// prospectus data: general study guidance for the first semester of
// BS CS). No course rows are invented here — the article is about HOW
// to study the semester, not a list of courses.
// ---------------------------------------------------------------
const guidanceBody = `## Semester 1 kis cheez ka hai?

BS Computer Science ka pehla semester bunyaad hai. Is semester mein aap seekhte hain ke computer ko instructions kaise dete hain — yani **Programming Fundamentals (PF)**. Jo student PF ko mazboot kar leta hai, uske liye aage ke semesters (OOP, Data Structures, Algorithms) asaan ho jate hain.

## PF mein kya seekhna hai?

- **Variables aur data types** — values ko store karna
- **Conditions (if/else)** — faislay karna
- **Loops** — kaam ko repeat karna
- **Functions** — code ko chhote hisson mein baantna
- **Arrays** — bohat si values ko aik saath sambhalna

## Kaise parhen? (3 asool)

1. **Roz thoda code likhen** — sirf parhna kaafi nahi; roz 30–45 minute khud code likhen.
2. **Error se na daren** — error ka matlab hai ke aap seekh rahe hain. Error aaye to usay Coding Helper mein paste karen, Roman Urdu mein samajh ayegi.
3. **Chhote projects banayen** — calculator, number guessing game, marksheet — jo bhi banayen, khud banayen.

## Aam ghaltiyan

- Code ko yaad karne ki koshish karna (samajhna hai, ratna nahi).
- Sirf lectures dekhna aur practice na karna.
- Dusron ka code copy karke khud na likhna.

> Agla qadam: Semester 1 ke baad Semester 2 mein aap OOP (Object-Oriented Programming) seekhenge — PF mazboot ho to OOP asaan lagti hai.`;

async function main() {
  // 0. Universities (v2) — MNSUAM first; degrees link to it below.
  let universityCount = 0;
  let mnsuamId: number | null = null;
  for (const uni of universities) {
    const saved = await prisma.university.upsert({
      where: { slug: uni.slug },
      update: { ...uni },
      create: { ...uni },
    });
    if (uni.shortName === "MNSUAM") mnsuamId = saved.id;
    universityCount++;
  }

  // 1. Degrees (order matters: subjects and guidance reference them).
  let degreeCount = 0;
  for (const row of allDegrees) {
    await prisma.degree.upsert({
      where: { slug: row.slug },
      update: { ...row },
      create: { ...row },
    });
    degreeCount++;
  }

  // v2: every MNSUAM prospectus degree belongs to MNSUAM.
  if (mnsuamId) {
    await prisma.degree.updateMany({
      where: { universityId: null },
      data: { universityId: mnsuamId },
    });
  }

  // 2. Subjects — the shared MS/PhD CS table under both degrees.
  const csDegrees = await prisma.degree.findMany({
    where: { name: { in: ["MS Computer Science", "PhD Computer Science"] } },
    select: { id: true },
  });
  let subjectCount = 0;
  for (const degree of csDegrees) {
    for (const [code, title, creditHours, notes] of csCourses) {
      await prisma.subject.upsert({
        where: { degreeId_code: { degreeId: degree.id, code } },
        update: {
          semester: null, // flat list in the prospectus — no semester split
          title,
          creditHours,
          isElective: false,
          notes,
        },
        create: {
          degreeId: degree.id,
          semester: null,
          code,
          title,
          creditHours,
          isElective: false,
          notes,
        },
      });
      subjectCount++;
    }
  }

  // 3. Guidance — BS CS Semester 1 starter article.
  const bsCs = await prisma.degree.findUnique({
    where: { slug: "bs-computer-science" },
    select: { id: true },
  });
  let guidanceCount = 0;
  if (bsCs) {
    const title = "Semester 1 — Programming Fundamentals se shuruaat";
    const existing = await prisma.guidanceContent.findFirst({
      where: { degreeId: bsCs.id, semester: 1, title },
    });
    if (existing) {
      await prisma.guidanceContent.update({
        where: { id: existing.id },
        data: { subjectId: null, body: guidanceBody, status: "published" },
      });
    } else {
      await prisma.guidanceContent.create({
        data: {
          degreeId: bsCs.id,
          semester: 1,
          subjectId: null, // covers the whole semester
          title,
          body: guidanceBody,
          status: "published",
        },
      });
    }
    guidanceCount = 1;
  }

  // 4. Communities.
  let communityCount = 0;
  for (const community of communities) {
    await prisma.community.upsert({
      where: { slug: community.slug },
      update: { ...community },
      create: { ...community },
    });
    communityCount++;
  }

  // 5. Sample FYPs (v2) — attached to a clearly-labelled sample
  // account so the showcase is not empty on day one.
  let sampleFypCount = 0;
  const sampleUser = await prisma.user.upsert({
    where: { email: "sample@careerdost.pk" },
    update: { name: "Career Dost Team (Sample)" },
    create: {
      name: "Career Dost Team (Sample)",
      email: "sample@careerdost.pk",
      // bcrypt hash of "career-dost-sample" (display-only account).
      password:
        "$2b$12$IzQmhUm//EX7tPWpak.ss.m9Vf7n0zo4io.6EGczw9wgeZWDgY4Ou",
      role: "student",
      university: "MNSUAM",
      fieldOfStudy: "Sample projects",
      bio: "Career Dost ki sample projects — ye asli student projects nahi hain, showcase dikhane ke liye hain.",
    },
  });
  for (const fyp of sampleFyps) {
    const existing = await prisma.fyp.findFirst({
      where: { userId: sampleUser.id, title: fyp.title },
    });
    if (existing) {
      await prisma.fyp.update({
        where: { id: existing.id },
        data: { ...fyp, status: "approved" },
      });
    } else {
      await prisma.fyp.create({
        data: { ...fyp, userId: sampleUser.id, status: "approved" },
      });
    }
    sampleFypCount++;
  }

  console.log(
    `Seeded ${universityCount} universities, ${degreeCount} degrees, ${subjectCount} subjects, ${guidanceCount} guidance article(s), ${communityCount} communities, ${sampleFypCount} sample FYPs.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
