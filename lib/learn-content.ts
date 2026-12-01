/**
 * Career Dost v2 — learning hub content (editorial, general knowledge).
 *
 * BS CS learning tracks (Basic / Intermediate / Advanced) and MLT lab
 * animated step-guides. The animations are interactive CSS/JS step
 * guides — NOT video (video generation is unavailable in this region;
 * video lessons are the user's own work-in-progress, marked Coming Soon).
 */

export type TrackLevel = {
  level: string;
  tagline: string;
  goal: string;
  topics: Array<{ title: string; detail: string }>;
  practice: string;
};

export const BS_CS_TRACKS: TrackLevel[] = [
  {
    level: "Basic",
    tagline: "Pehli baar programming seekh rahe ho? Yahan se shuru karen.",
    goal: "Is level ke baad aap chhote programs khud likh sakenge — calculator, number guessing game, marksheet.",
    topics: [
      {
        title: "Programming kya hai?",
        detail:
          "Computer ko step-by-step instructions dena. Jaise khana pakane ki recipe — aik aik step likha hota hai, computer waisa hi karta hai.",
      },
      {
        title: "Variables aur data types",
        detail:
          "Values ko store karna — number (int), text (string), decimal (float). Jaise dabbe par naam likh kar usmein cheez rakhna.",
      },
      {
        title: "Input aur Output",
        detail:
          "User se data lena (input) aur screen par dikhana (output). Har program ki bunyaad yehi hai.",
      },
      {
        title: "Conditions (if / else)",
        detail:
          "Faislay karna — agar marks 50 se zyada hain to 'Pass', warna 'Fail'. Zindagi ke faislon jaisa hi hai.",
      },
      {
        title: "Loops (for / while)",
        detail:
          "Aik kaam ko baar baar karna — jaise 1 se 10 tak ginti. Loop ke baghair 10 baar aik hi line likhni parti.",
      },
      {
        title: "Functions",
        detail:
          "Code ko chhote hisson mein baantna — aik function aik kaam kare. Jaise ghar ke har kamre ka alag kaam hota hai.",
      },
      {
        title: "Arrays / Lists",
        detail:
          "Bohat si values ko aik saath sambhalna — jaise aik hi register mein poori class ke marks.",
      },
    ],
    practice:
      "Roz 30–45 minute khud code likhen: calculator, number guessing game, aur aik simple marksheet program. Sirf parhna kaafi nahi — likhna zaroori hai.",
  },
  {
    level: "Intermediate",
    tagline: "Basic aa gaya? Ab asli programming shuru hoti hai.",
    goal: "Is level ke baad aap OOP samajh kar baray programs bana sakenge — student record system, library system.",
    topics: [
      {
        title: "OOP — Object-Oriented Programming",
        detail:
          "Cheezon ko 'objects' ki tarah dekhna — jaise 'Student' aik object hai jis ke naam, roll number aur marks hain. Class blueprint hai, object us se bana hua ghar hai.",
      },
      {
        title: "Data Structures — Stack, Queue, Linked List",
        detail:
          "Data ko tartib se rakhna — jaise thaali mein bartan (stack: jo aakhir mein rakha, pehle uthega), aur line mein khare log (queue: jo pehle aaya, pehle jayega).",
      },
      {
        title: "File Handling",
        detail:
          "Data ko file mein save karna aur wapas parhna — taake program band hone ke baad bhi data na khoye. Jaise register mein likhna.",
      },
      {
        title: "Searching aur Sorting",
        detail:
          "Cheezein dhoondhna aur tartib dena — jaise dictionary mein lafz dhoondhna, ya marks ke hisaab se list sort karna.",
      },
      {
        title: "Databases ki shuruaat (SQL)",
        detail:
          "Data ko tables mein rakhna — jaise Excel sheet. SELECT, INSERT, UPDATE, DELETE — ye 4 commands hi kaafi hain shuru mein.",
      },
      {
        title: "Error handling (try / catch)",
        detail:
          "Program ko girne se bachana — agar aik jagah ghalti ho to program rukne ki bajaye sambhal jaye. Jaise gari mein seat belt.",
      },
    ],
    practice:
      "Aik poora project banayen: Student Record System (add, search, delete, save in file). Phir usi ko database ke saath dobara banayen.",
  },
  {
    level: "Advanced",
    tagline: "Ab aap developer banne ke raaste par hain.",
    goal: "Is level ke baad aap web/app development aur FYP ki taraf ja sakenge — poora project khud design aur bana sakenge.",
    topics: [
      {
        title: "Algorithms — sochne ka tareeqa",
        detail:
          "Masla solve karne ka behtareen tareeqa dhoondhna — jaise bazar mein sab se sasta rasta dhoondhna. Time complexity ka khayal rakhna seekhen.",
      },
      {
        title: "Web Development (HTML, CSS, JavaScript)",
        detail:
          "Websites banana — HTML dhancha hai, CSS rang-roop hai, JavaScript harkat hai. Teenon mil kar website banti hai.",
      },
      {
        title: "Backend aur APIs",
        detail:
          "Website ke peeche ka hissa — data kahan save hota hai, login kaise kaam karta hai. API do programs ke darmiyan baat cheet ka tareeqa hai.",
      },
      {
        title: "Version Control (Git / GitHub)",
        detail:
          "Apne code ki history sambhalna — jaise document ke purane versions. GitHub par apna code dikhana — yehi aapka portfolio hai.",
      },
      {
        title: "Project banana aur deploy karna",
        detail:
          "Poora project — idea, design, code, testing, aur live karna. FYP ke liye yehi sab kaam ata hai.",
      },
      {
        title: "Vibe Coding",
        detail:
          "AI tools se code likhwana — Cursor, Muse, v0. Prompt likhna seekhen aur AI se project banwayen. Poori guide: /vibe-coding",
      },
    ],
    practice:
      "Aik real project banayen aur GitHub par dalen — jaise Hostel Expense Manager ya apni university ka koi masla solve karne wali app. Yehi FYP ki bunyaad ban sakta hai.",
  },
];

export type LabStep = {
  title: string;
  detail: string;
  /** CSS animation kind shown for this step */
  animation: "pour" | "spin" | "drop" | "check" | "mix" | "read";
};

export type LabProcedure = {
  id: string;
  title: string;
  intro: string;
  duration: string;
  steps: LabStep[];
};

export const MLT_LABS: LabProcedure[] = [
  {
    id: "blood-sample-collection",
    title: "Blood Sample Collection (Khoon ka sample lena)",
    intro:
      "Hospital lab ka sab se pehla kaam — mareez se khoon ka sample sahi tareeqe se lena. Ghalat sample = ghalat report.",
    duration: "5–10 minute",
    steps: [
      {
        title: "Mareez ki pehchan confirm karen",
        detail:
          "Naam aur ID dobara poochhen — ghalat mareez ka sample sab se bara khatra hai. Label pehle se tayyar rakhen.",
        animation: "check",
      },
      {
        title: "Haath dhoyen aur gloves pehnen",
        detail:
          "Infection se bachne ke liye haath dhoyen, phir naye gloves pehnen. Har mareez ke liye naye gloves.",
        animation: "check",
      },
      {
        title: "Vein dhoondhen aur tourniquet lagayen",
        detail:
          "Bazu ke andar wali vein (rag) ko mehsus karen — tourniquet bandhne se vein ubhar kar nazar ati hai.",
        animation: "drop",
      },
      {
        title: "Jaga saaf karen (antiseptic)",
        detail:
          "Alcohol swab se jaga ko gol dairay mein saaf karen — phir us jagah ko dobara haath na lagayen.",
        animation: "pour",
      },
      {
        title: "Needle se sample len",
        detail:
          "Needle ko vein mein halke se dalen — khoon tube mein ana shuru ho jayega. Tube ko hilayen (mix) taake khoon jam na jaye.",
        animation: "pour",
      },
      {
        title: "Needle nikalen aur dabayen",
        detail:
          "Tourniquet kholen, needle nikalen, aur cotton se jaga ko 2–3 minute dabayen taake khoon ruk jaye.",
        animation: "check",
      },
      {
        title: "Tube par label lagayen",
        detail:
          "Mareez ka naam, date aur time likh kar tube par label lagayen — label lagaye baghair sample bekar hai.",
        animation: "check",
      },
    ],
  },
  {
    id: "blood-grouping",
    title: "Blood Grouping Test (Blood group maloom karna)",
    intro:
      "Khoon ka group (A, B, AB, O) maloom karna — transfusion (khoon charhana) se pehle ye test lazmi hai.",
    duration: "10–15 minute",
    steps: [
      {
        title: "Slide par 3 drops lagayen",
        detail:
          "Saaf slide par khoon ke 3 chhote drops aik line mein lagayen — har drop alag test ke liye hai.",
        animation: "drop",
      },
      {
        title: "Anti-A, Anti-B, Anti-D milayen",
        detail:
          "Pehle drop mein Anti-A, doosre mein Anti-B, teesre mein Anti-D (Rh) ka aik aik drop milayen.",
        animation: "drop",
      },
      {
        title: "Stick se milayen (mix karen)",
        detail:
          "Har drop ko alag stick se halke se milayen — sticks aik doosre se na milen, warna result ghalat hoga.",
        animation: "mix",
      },
      {
        title: "2 minute intezar karen",
        detail:
          "Reaction hone mein waqt lagta hai — jaldi na karen. Slide ko halka sa hilate rahen.",
        animation: "spin",
      },
      {
        title: "Clumping (guchchay) dekhen",
        detail:
          "Jis drop mein khoon ke chhote guchchay (clumps) ban jayen, wo group positive hai. Jaise: Anti-A mein clump = group A.",
        animation: "read",
      },
      {
        title: "Result likhen",
        detail:
          "Group (A/B/AB/O) aur Rh (+ ya -) dono likhen — jaise 'B Positive'. Doosri baar check karke confirm karen.",
        animation: "check",
      },
    ],
  },
  {
    id: "cbc",
    title: "CBC — Complete Blood Count",
    intro:
      "Khoon ki mukammal ginti — red cells, white cells, platelets aur hemoglobin. Bukhar aur kamzori ki sab se aam jaanch.",
    duration: "15–20 minute",
    steps: [
      {
        title: "EDTA tube mein sample len",
        detail:
          "CBC ke liye khoon EDTA wali (purple cap) tube mein liya jata hai — ye khoon ko jamne nahi deta.",
        animation: "pour",
      },
      {
        title: "Tube ko halke se ulta seedha karen",
        detail:
          "Tube ko 8–10 baar halke se ulta seedha karen (mix) — zor se na hilayen, warna cells toot jayenge.",
        animation: "mix",
      },
      {
        title: "Analyzer mein sample dalen",
        detail:
          "Tube ko CBC analyzer machine mein lagayen — machine khud hi cells gin leti hai.",
        animation: "spin",
      },
      {
        title: "Machine ka result dekhen",
        detail:
          "Hemoglobin, RBC, WBC, Platelets — har value machine se ati hai. Normal range se compare karen.",
        animation: "read",
      },
      {
        title: "Smear bana kar microscope se dekhen",
        detail:
          "Aik drop khoon slide par phela kar (smear) microscope se dekhen — cells ki shape aur size check karen.",
        animation: "read",
      },
      {
        title: "Report tayyar karen",
        detail:
          "Saari values likh kar report banayen — jo value normal range se bahar ho, usay mark karen.",
        animation: "check",
      },
    ],
  },
  {
    id: "urine-analysis",
    title: "Urine Analysis (Peshaab ki jaanch)",
    intro:
      "Peshaab ki jaanch se kidney, sugar aur infection ka pata chalta hai — sab se sasti aur aam lab test.",
    duration: "10–15 minute",
    steps: [
      {
        title: "Sahi sample len",
        detail:
          "Subah ka pehla sample (mid-stream) behtareen hota hai — saaf container mein len, aur 1 ghante mein test karen.",
        animation: "pour",
      },
      {
        title: "Rang aur saaf-pan dekhen",
        detail:
          "Aankh se dekhen — rang peela hona chahiye, aur sample saaf hona chahiye. Gehra rang ya dhundla pan note karen.",
        animation: "read",
      },
      {
        title: "Dipstick test karen",
        detail:
          "Dipstick (strip) ko sample mein dubo kar nikalen — strip ke rang badalne se sugar, protein aur pH ka pata chalta hai.",
        animation: "drop",
      },
      {
        title: "Strip ke rang chart se milayen",
        detail:
          "1 minute baad strip ke rangon ko chart se milayen — har rang aik value batata hai.",
        animation: "read",
      },
      {
        title: "Centrifuge se sediment dekhen",
        detail:
          "Sample ko centrifuge machine mein ghuma kar neeche baithne wali cheez (sediment) ko microscope se dekhen — cells ya crystals nazar ayen to note karen.",
        animation: "spin",
      },
      {
        title: "Report likhen",
        detail:
          "Saari values likh kar report banayen — sugar ya protein mile to doctor ko batana zaroori hai.",
        animation: "check",
      },
    ],
  },
];

/** Degrees whose learning content is "Coming Soon" (spec page 3). */
export const LEARN_COMING_SOON = [
  {
    title: "Food Science",
    note: "Food Science ke practicals aur labs jald aa rahe hain — abhi Coming Soon mein hai.",
  },
  {
    title: "Agriculture",
    note: "Agriculture ke field practicals aur guides jald aa rahe hain — abhi Coming Soon mein hai.",
  },
];
