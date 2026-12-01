/**
 * Career Dost v2 — degree detail extras (editorial content).
 *
 * Industries / countries lists are GENERAL guidance ("aam tor par
 * is degree wale kin jagah kaam karte hain") — NOT verified statistics.
 * Salary figures are NEVER here: salaries stay null/TBD in the
 * database until verified from authentic sources (HEC/PHEC/government).
 *
 * Only a few degrees have curated lists so far; every other degree
 * shows the honest "verify ho raha hai" state. Add more entries here
 * as the content team curates them — never invent figures.
 */

export type DegreeExtra = {
  /** Typical industries where graduates of this degree work. */
  industries: string[];
  /** Countries where graduates commonly find opportunities. */
  countries: string[];
  /** Short note on what the field is about (shown under "Field"). */
  fieldNote?: string;
};

/** Keyed by degree slug. */
export const DEGREE_EXTRAS: Record<string, DegreeExtra> = {
  "bs-computer-science": {
    industries: [
      "Software houses aur IT companies",
      "Banks aur financial institutions (IT departments)",
      "Telecom companies",
      "Government IT departments (NADRA, FBR, etc.)",
      "E-commerce aur startups",
      "Freelancing (Upwork, Fiverr) — remote kaam",
      "Schools / universities (teaching)",
    ],
    countries: [
      "Pakistan",
      "United Arab Emirates (Dubai, Abu Dhabi)",
      "Saudi Arabia",
      "United Kingdom",
      "Canada",
      "Australia",
      "United States",
      "Europe (Germany, Netherlands)",
    ],
    fieldNote:
      "Computer Science — software banana, systems samajhna aur technology se problems solve karna.",
  },
  "bs-information-technology": {
    industries: [
      "Software houses aur IT companies",
      "Telecom companies",
      "Banks (IT / networking departments)",
      "Government IT departments",
      "E-commerce aur startups",
      "Freelancing — remote kaam",
    ],
    countries: [
      "Pakistan",
      "United Arab Emirates",
      "Saudi Arabia",
      "United Kingdom",
      "Canada",
      "Australia",
    ],
    fieldNote:
      "Information Technology — computer systems, networks aur IT services chalana aur sambhalna.",
  },
  "bs-data-science": {
    industries: [
      "Software houses aur tech companies",
      "Banks aur fintech",
      "Telecom companies",
      "E-commerce (data teams)",
      "Government data departments",
      "Freelancing — remote kaam",
    ],
    countries: [
      "Pakistan",
      "United Arab Emirates",
      "United Kingdom",
      "Canada",
      "Australia",
      "United States",
      "Europe",
    ],
    fieldNote:
      "Data Science — data se faislay nikalna: analysis, AI aur machine learning ki taraf pehla qadam.",
  },
  "bs-medical-laboratory-technology": {
    industries: [
      "Government aur private hospitals (labs)",
      "Diagnostic laboratories",
      "Blood banks",
      "Research laboratories",
      "Pharmaceutical companies",
      "Public health departments",
    ],
    countries: [
      "Pakistan",
      "United Arab Emirates",
      "Saudi Arabia",
      "Qatar",
      "United Kingdom",
      "Canada",
      "Australia",
    ],
    fieldNote:
      "Medical Laboratory Technology — hospital labs mein tests karna: blood, urine aur doosri samples ki jaanch.",
  },
  "bs-public-health": {
    industries: [
      "Government health departments",
      "Hospitals (community health)",
      "NGOs aur health programmes",
      "WHO / UNICEF jaise idare (field roles)",
      "Universities (teaching / research)",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Public Health — poori community ki sehat behtar banana: prevention, awareness aur health programmes.",
  },
  "bs-microbiology": {
    industries: [
      "Hospital laboratories",
      "Diagnostic labs",
      "Pharmaceutical companies",
      "Food industry (quality labs)",
      "Research institutes",
      "Universities (teaching / research)",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Microbiology — chhote jandaron (microbes) ki parhai: beemariyan, vaccines aur lab research.",
  },
  "bs-biochemistry": {
    industries: [
      "Hospital aur diagnostic labs",
      "Pharmaceutical companies",
      "Research institutes",
      "Food industry",
      "Universities (teaching / research)",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Biochemistry — zinda cheezon ke andar ki chemistry: khoon, enzymes aur dawaaiyon ki science.",
  },
  "bs-biotechnology": {
    industries: [
      "Biotech companies aur research labs",
      "Pharmaceutical companies",
      "Agriculture research (seeds, crops)",
      "Food industry",
      "Universities (teaching / research)",
    ],
    countries: ["Pakistan", "United Arab Emirates", "United Kingdom", "Canada", "Australia", "Europe"],
    fieldNote:
      "Biotechnology — technology se zindagi ki science: beej, dawaaiyan aur research.",
  },
  "bs-zoology": {
    industries: [
      "Wildlife departments",
      "Zoos aur fisheries departments",
      "Universities (teaching / research)",
      "NGOs (wildlife conservation)",
      "Government research institutes",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Zoology — janwaron ki parhai: wildlife, fisheries aur environment.",
  },
  "b-sc-hons-agriculture-agronomy": {
    industries: [
      "Agriculture departments (government)",
      "Seed companies",
      "Fertilizer aur pesticide companies",
      "Banks (agriculture loans)",
      "NGOs aur development projects",
      "Apni zameen / farming",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada", "Australia"],
    fieldNote:
      "Agronomy — faslon ki science: behtar paidawar ke liye zameen, beej, pani aur khaad ka ilm.",
  },
  "b-sc-hons-agriculture-horticulture": {
    industries: [
      "Agriculture departments (government)",
      "Nurseries aur fruit farms",
      "Food processing companies",
      "Seed companies",
      "Landscape aur gardening businesses",
      "Apni zameen / farming",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada", "Australia"],
    fieldNote:
      "Horticulture — phal, sabziyan aur phool ugane ki science.",
  },
  "b-sc-hons-food-science-and-technology": {
    industries: [
      "Food processing companies",
      "Beverage companies",
      "Quality control labs",
      "Government food departments",
      "Restaurants / food businesses",
      "Research institutes",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Food Science and Technology — khana mehfooz aur behtar banana: processing, quality aur safety.",
  },
  "b-sc-hons-human-nutrition-and-dietetics": {
    industries: [
      "Hospitals (dietitians)",
      "Clinics aur fitness centres",
      "Food companies",
      "Schools (nutrition programmes)",
      "NGOs (health programmes)",
      "Apni clinic / consultancy",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "United Kingdom", "Canada", "Australia"],
    fieldNote:
      "Human Nutrition and Dietetics — sehatmand ghiza ka ilm: diet plans aur nutrition counselling.",
  },
  "bba-agribusiness": {
    industries: [
      "Agribusiness companies",
      "Banks (agriculture finance)",
      "Seed / fertilizer companies",
      "Food companies",
      "Government agriculture departments",
      "Apna business / startup",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada", "Australia"],
    fieldNote:
      "BBA Agribusiness — zaraat ka business: management, marketing aur finance — kheti ko business ki nazar se.",
  },
  "b-sc-agricultural-engineering": {
    industries: [
      "Agriculture engineering departments (government)",
      "Irrigation departments",
      "Tractor / machinery companies",
      "Construction (rural infrastructure)",
      "Consultancy firms",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada", "Australia"],
    fieldNote:
      "Agricultural Engineering — kheti ke liye machines aur systems: irrigation, tractors aur farm technology.",
  },
  "b-sc-hons-poultry-sciences": {
    industries: [
      "Poultry farms aur hatcheries",
      "Feed companies",
      "Poultry processing companies",
      "Government livestock departments",
      "Apna poultry business",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada"],
    fieldNote:
      "Poultry Sciences — murghi palna ki science: feed, health aur poultry farming ka business.",
  },
  "b-sc-hons-animal-sciences": {
    industries: [
      "Livestock departments (government)",
      "Dairy farms aur milk companies",
      "Feed companies",
      "Veterinary pharma companies",
      "Apna dairy / livestock business",
    ],
    countries: ["Pakistan", "United Arab Emirates", "Saudi Arabia", "Canada", "Australia"],
    fieldNote:
      "Animal Sciences — maweshi aur dairy ki science: doodh, gosht aur janwaron ki dekh bhaal.",
  },
};

/**
 * Scholarships — the 9 verified scholarships from lib/scholarships.ts
 * (official sources: HEC, provincial governments, fund sites;
 * retrieved 2026-12-01). Re-exported here for degree pages. The PM
 * Laptop Scheme is NOT a scholarship and is deliberately NOT listed.
 */
export { SCHOLARSHIPS } from "./scholarships";
export type { Scholarship } from "./scholarships";

/** Learning-track pages available for a degree slug (v2). */
export function learnLinkFor(slug: string): string | null {
  if (slug === "bs-computer-science") return "/learn/bs-computer-science";
  if (slug === "bs-medical-laboratory-technology") return "/learn/mlt-labs";
  return null;
}
