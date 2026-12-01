/**
 * Career Dost v2 — 12th-stream counselling.
 *
 * The quiz asks the student's 12th stream FIRST (page 1 of the user's
 * spec), then shows only the degrees that stream can do.
 *
 * Streams: Medical (Pre-Medical), Engineering (non-medical),
 * ICS, ICS with Physics, FA.
 *
 * HOW ELIGIBILITY IS DECIDED (honest, general guidance — NOT an
 * admissions authority): each degree's faculty/department/field-tags
 * map to the streams that can generally do it in Pakistan. The result
 * page always carries the disclaimer: final eligibility must be
 * checked in the university's official prospectus / admission policy.
 * Nothing here is a verified per-degree admission rule.
 */

export type StreamKey =
  | "medical"
  | "engineering"
  | "ics"
  | "ics-physics"
  | "fa";

export const STREAMS: Array<{
  key: StreamKey;
  label: string;
  hint: string;
}> = [
  {
    key: "medical",
    label: "Medical (Pre-Medical)",
    hint: "FSc Pre-Medical — Biology, Chemistry, Physics",
  },
  {
    key: "engineering",
    label: "Engineering (non-medical)",
    hint: "FSc Pre-Engineering — Maths, Chemistry, Physics",
  },
  {
    key: "ics",
    label: "ICS",
    hint: "Intermediate in Computer Science",
  },
  {
    key: "ics-physics",
    label: "ICS with Physics",
    hint: "ICS jin ke subjects mein Physics bhi ho",
  },
  {
    key: "fa",
    label: "FA",
    hint: "Faculty of Arts — humanities / social sciences",
  },
];

export function streamLabel(key: string): string {
  return STREAMS.find((s) => s.key === key)?.label ?? key;
}

/** Minimal degree shape the eligibility function needs. */
export type StreamDegree = {
  level: string;
  faculty: string | null;
  department: string | null;
  fieldTags: unknown;
};

function tagsOf(degree: StreamDegree): string[] {
  return Array.isArray(degree.fieldTags)
    ? (degree.fieldTags as string[])
    : [];
}

/**
 * Which 12th streams can generally do this degree?
 * Postgraduate degrees return [] (the quiz suggests BS only).
 */
export function eligibleStreams(degree: StreamDegree): StreamKey[] {
  if (degree.level !== "undergraduate") return [];
  const faculty = (degree.faculty ?? "").toLowerCase();
  const dept = (degree.department ?? "").toLowerCase();
  const tags = tagsOf(degree);
  const has = (...needles: string[]) =>
    needles.some((n) => tags.includes(n));

  const out = new Set<StreamKey>();

  // Institute of Computing — ICS / ICS with Physics.
  if (faculty.includes("computing")) {
    out.add("ics");
    out.add("ics-physics");
    return [...out];
  }

  // Agricultural engineering — Pre-Engineering, and ICS with Physics.
  if (dept.includes("agricultural engineering")) {
    out.add("engineering");
    out.add("ics-physics");
    return [...out];
  }

  // Health / life sciences — Pre-Medical.
  if (
    dept.includes("pathobiology") ||
    dept.includes("biochemistry") ||
    dept.includes("zoology") ||
    dept.includes("poultry") ||
    dept.includes("animal and dairy") ||
    has("health", "medical", "lab", "biology", "nutrition", "animals", "poultry", "biotech")
  ) {
    out.add("medical");
  }

  // Agriculture degrees — in Pakistan, B.Sc. (Hons.) Agriculture
  // generally accepts FSc Pre-Medical and Pre-Engineering.
  if (
    faculty.includes("agriculture & environmental") ||
    dept.includes("agronomy") ||
    dept.includes("horticulture") ||
    dept.includes("soil") ||
    dept.includes("plant breeding") ||
    dept.includes("plant protection") ||
    has("crops", "farming", "field-work", "plants", "seeds", "forest")
  ) {
    out.add("medical");
    out.add("engineering");
  }

  // Food / nutrition — Pre-Medical.
  if (dept.includes("food science") || dept.includes("nutrition")) {
    out.add("medical");
  }

  // Home Sciences — FA (arts) students, and Pre-Medical.
  if (dept.includes("home sciences")) {
    out.add("fa");
    out.add("medical");
  }

  // Social sciences / business — FA mainly; business also takes ICS.
  if (
    dept.includes("resource economics") ||
    dept.includes("agribusiness") ||
    dept.includes("outreach") ||
    has("business", "economics", "finance", "management", "entrepreneurship", "society", "social")
  ) {
    out.add("fa");
    if (has("business", "management", "entrepreneurship", "economics", "finance")) {
      out.add("ics");
    }
  }

  return [...out];
}

/**
 * The 20 general questions (v2, spec page 7): asked when the student
 * does NOT know their interest. Each option maps to 1–2 interest
 * tags (the same tags the degrees carry in `fieldTags`). The result
 * page counts the tags and matches BS degrees by them.
 */
export type QuizQuestion = {
  id: string;
  question: string;
  options: Array<{ label: string; tags: string[] }>;
};

export const GENERAL_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "Free time mein sab se zyada kya karna pasand hai?",
    options: [
      { label: "Computer / mobile par kuch banana ya seekhna", tags: ["computers", "programming"] },
      { label: "Poday lagana ya bagh mein kaam karna", tags: ["agriculture", "plants"] },
      { label: "Janwaron ke saath waqt guzarna", tags: ["animals"] },
      { label: "Kitabein parhna ya kuch naya research karna", tags: ["science", "research"] },
    ],
  },
  {
    id: "q2",
    question: "Zindagi mein kya achieve karna chahte ho?",
    options: [
      { label: "Apni software / tech company banana", tags: ["computers", "business"] },
      { label: "Kisanon ki zindagi behtar banana", tags: ["agriculture", "community"] },
      { label: "Logon ki sehat ki khidmat karna", tags: ["health", "medical"] },
      { label: "Apna business khada karna", tags: ["business", "entrepreneurship"] },
    ],
  },
  {
    id: "q3",
    question: "School/college mein konsa subject sab se zyada pasand tha?",
    options: [
      { label: "Computer Science", tags: ["computers", "programming"] },
      { label: "Biology", tags: ["health", "biology"] },
      { label: "Chemistry", tags: ["science", "lab"] },
      { label: "Maths", tags: ["data", "engineering"] },
    ],
  },
  {
    id: "q4",
    question: "Kis tarah ka kaam karna pasand karoge?",
    options: [
      { label: "Computer par baith kar kaam", tags: ["computers", "technology"] },
      { label: "Bahar field / farm mein kaam", tags: ["agriculture", "environment"] },
      { label: "Logon ki madad karna", tags: ["health", "community"] },
      { label: "Cheezein banana ya machines se kaam", tags: ["engineering", "machines"] },
    ],
  },
  {
    id: "q5",
    question: "Agar aik din ke liye kisi professional ke saath kaam karna ho to kis ke saath?",
    options: [
      { label: "Software developer", tags: ["programming", "computers"] },
      { label: "Doctor / lab scientist", tags: ["health", "lab"] },
      { label: "Agriculture officer / kisan", tags: ["agriculture", "farming"] },
      { label: "Businessman / manager", tags: ["business", "management"] },
    ],
  },
  {
    id: "q6",
    question: "Kis cheez mein sab se zyada dilchaspi hai?",
    options: [
      { label: "AI / robots / nayi technology", tags: ["data", "ai"] },
      { label: "Khana aur food", tags: ["food", "nutrition"] },
      { label: "Janwar aur wildlife", tags: ["animals", "biology"] },
      { label: "Paisa, business aur finance", tags: ["economics", "finance"] },
    ],
  },
  {
    id: "q7",
    question: "Kis environment mein kaam karna pasand karoge?",
    options: [
      { label: "Office ya lab mein", tags: ["science", "lab"] },
      { label: "Khet / farm / bahar", tags: ["agriculture", "field-work"] },
      { label: "Hospital ya clinic mein", tags: ["health", "medical"] },
      { label: "Ghar se online", tags: ["computers", "technology"] },
    ],
  },
  {
    id: "q8",
    question: "Kis tarah ki khabar parh kar zyada dilchaspi hoti hai?",
    options: [
      { label: "Nayi technology aur apps", tags: ["technology", "computers"] },
      { label: "Fasal aur mausam", tags: ["agriculture", "crops"] },
      { label: "Sehat aur beemariyan", tags: ["health", "science"] },
      { label: "Stock market aur business", tags: ["finance", "business"] },
    ],
  },
  {
    id: "q9",
    question: "School mein konsa project sab se acha laga tha?",
    options: [
      { label: "Website ya app banana", tags: ["programming", "computers"] },
      { label: "Science model banana", tags: ["science", "research"] },
      { label: "Poday ugana (grow karna)", tags: ["plants", "agriculture"] },
      { label: "Presentation dena", tags: ["management", "society"] },
    ],
  },
  {
    id: "q10",
    question: "Aapko kis cheez se khushi milti hai?",
    options: [
      { label: "Kuch naya seekh kar", tags: ["research", "science"] },
      { label: "Logon ki madad kar ke", tags: ["community", "health"] },
      { label: "Paisa kama kar", tags: ["business", "finance"] },
      { label: "Kuch apne haath se bana kar", tags: ["engineering", "design"] },
    ],
  },
  {
    id: "q11",
    question: "Kis tarah ki videos dekhna pasand hai?",
    options: [
      { label: "Coding tutorials", tags: ["programming", "computers"] },
      { label: "Farming / agriculture", tags: ["agriculture", "farming"] },
      { label: "Health tips", tags: ["health", "nutrition"] },
      { label: "Business aur money", tags: ["business", "economics"] },
    ],
  },
  {
    id: "q12",
    question: "Agar paise ki fikar na ho to kya karna chahenge?",
    options: [
      { label: "Games ya apps banana", tags: ["computers", "programming"] },
      { label: "Environment bachana", tags: ["environment", "nature"] },
      { label: "Logon ka ilaj karna", tags: ["health", "medical"] },
      { label: "Duniya ghoomna aur business karna", tags: ["business", "entrepreneurship"] },
    ],
  },
  {
    id: "q13",
    question: "Konsi skill seekhna chahte ho?",
    options: [
      { label: "Programming", tags: ["programming", "computers"] },
      { label: "Khana pakana / food", tags: ["food", "nutrition"] },
      { label: "Photography / design", tags: ["design", "technology"] },
      { label: "Logon se baat karna (public speaking)", tags: ["management", "society"] },
    ],
  },
  {
    id: "q14",
    question: "Kis jagah kaam karna pasand karoge?",
    options: [
      { label: "Software house", tags: ["computers", "programming"] },
      { label: "Hospital ya lab", tags: ["lab", "health"] },
      { label: "Farm / field", tags: ["agriculture", "field-work"] },
      { label: "Bank ya office", tags: ["finance", "business"] },
    ],
  },
  {
    id: "q15",
    question: "Aapki sab se bari strength kya hai?",
    options: [
      { label: "Logic aur problems solve karna", tags: ["programming", "data"] },
      { label: "Logon se baat karna", tags: ["society", "management"] },
      { label: "Haath se kaam karna", tags: ["engineering", "technology"] },
      { label: "Parhna aur yaad rakhna", tags: ["research", "science"] },
    ],
  },
  {
    id: "q16",
    question: "Kis cheez ke baare mein zyada parhna chahte ho?",
    options: [
      { label: "Computers aur internet", tags: ["computers", "technology"] },
      { label: "Poday aur faslein", tags: ["plants", "agriculture"] },
      { label: "Insani jism (human body)", tags: ["health", "biology"] },
      { label: "Paisa aur maeeshat (economy)", tags: ["finance", "economics"] },
    ],
  },
  {
    id: "q17",
    question: "Apne sheher mein kya behtar karna chahte ho?",
    options: [
      { label: "Technology lana", tags: ["computers", "technology"] },
      { label: "Safai aur environment", tags: ["environment", "nature"] },
      { label: "Sehat ki sahulat", tags: ["health", "community"] },
      { label: "Rozgar aur business", tags: ["business", "entrepreneurship"] },
    ],
  },
  {
    id: "q18",
    question: "Kin logon ke saath kaam karna pasand karoge?",
    options: [
      { label: "Developers", tags: ["computers", "programming"] },
      { label: "Doctors aur nurses", tags: ["health", "medical"] },
      { label: "Kisan", tags: ["agriculture", "community"] },
      { label: "Managers aur businessmen", tags: ["management", "business"] },
    ],
  },
  {
    id: "q19",
    question: "Aapka dream job kya hai?",
    options: [
      { label: "Software engineer", tags: ["programming", "computers"] },
      { label: "Doctor", tags: ["health", "medical"] },
      { label: "Agriculture officer", tags: ["agriculture", "crops"] },
      { label: "Bank manager", tags: ["finance", "management"] },
    ],
  },
  {
    id: "q20",
    question: "Sab se zyada kis cheez ka shoq hai?",
    options: [
      { label: "Gadgets aur technology", tags: ["technology", "computers"] },
      { label: "Khana pakana", tags: ["food", "nutrition"] },
      { label: "Janwar palna", tags: ["animals", "poultry"] },
      { label: "Naye ideas aur startups", tags: ["entrepreneurship", "business"] },
    ],
  },
];
