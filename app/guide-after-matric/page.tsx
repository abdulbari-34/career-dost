import Link from "next/link";

/**
 * Career Dost v2 — Matric ke baad guide (spec page 9).
 * Editorial / general guidance: streams after Matric, what to do
 * after Inter, and how the counselling quiz helps.
 */

const MATRIC_STREAMS: Array<{
  name: string;
  subjects: string;
  leadsTo: string;
  whoFor: string;
}> = [
  {
    name: "Science — Pre-Medical",
    subjects: "Biology, Chemistry, Physics",
    leadsTo: "MBBS, BDS, DVM, BS MLT, BS Nursing, BS Public Health, Pharmacy, B.Sc. Agriculture",
    whoFor:
      "Jin ko biology pasand hai aur doctor ya health field mein jana hai.",
  },
  {
    name: "Science — Pre-Engineering",
    subjects: "Maths, Chemistry, Physics",
    leadsTo: "Engineering (all fields), BS CS, BS IT, B.Sc. Agriculture, Architecture",
    whoFor:
      "Jin ko maths aur machines pasand hain — engineering ya computing ki taraf jana hai.",
  },
  {
    name: "ICS — Intermediate in Computer Science",
    subjects: "Computer Science, Maths/Statistics, Physics/Economics",
    leadsTo: "BS CS, BS IT, BS Data Science, BS Software Engineering, BBA",
    whoFor:
      "Jin ko computers pasand hain — software aur IT ki taraf jana hai.",
  },
  {
    name: "ICom — Intermediate in Commerce",
    subjects: "Accounting, Business, Economics",
    leadsTo: "BBA, BS Accounting & Finance, BS Commerce, BS Economics",
    whoFor: "Jin ko business aur paisa (finance) mein dilchaspi hai.",
  },
  {
    name: "FA — Faculty of Arts",
    subjects: "Humanities / Social Sciences (Urdu, English, Islamiat, Civics, etc.)",
    leadsTo: "BS Sociology, BA, BBA, CSS ki tayyari, teaching, media",
    whoFor:
      "Jin ko parhna, likhna, logon se baat karna pasand hai — ya jin ke marks science mein kam aaye.",
  },
];

export default function GuideAfterMatricPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">
        Matric ke baad kya karen? (Complete Guide)
      </h1>
      <p className="text-sm text-slate-500 mt-1">
        Matric ke baad sab se pehla bara faisla: konsa stream lena hai?
        Ye guide batayegi ke har stream kya hai, kis taraf le jata hai,
        aur Inter ke baad kya karna hai.
      </p>

      {/* Streams after Matric */}
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-3">
          Matric ke baad konsa stream?
        </h2>
        <div className="space-y-3">
          {MATRIC_STREAMS.map((s) => (
            <div key={s.name} className="bg-white border rounded p-5">
              <h3 className="font-bold text-lg">{s.name}</h3>
              <p className="text-sm mt-1">
                <strong>Subjects:</strong> {s.subjects}
              </p>
              <p className="text-sm mt-1">
                <strong>Kis taraf le jata hai:</strong> {s.leadsTo}
              </p>
              <p className="text-sm mt-1">
                <strong>Kis ke liye:</strong> {s.whoFor}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How to choose */}
      <section className="bg-white border rounded p-6 mt-8">
        <h2 className="font-bold text-lg">Stream kaise chunen? (3 sawal)</h2>
        <ol className="list-decimal list-inside text-sm mt-2 space-y-2">
          <li>
            <strong>Mujhe konsa subject pasand hai?</strong> — Jo subject
            pasand hai, usi taraf jayen. Pasand ke baghair 2 saal mushkil
            honge.
          </li>
          <li>
            <strong>Mere marks kya kehte hain?</strong> — Agar science mein
            marks ache hain to Pre-Medical/Pre-Engineering; agar maths
            kamzor hai to ICS ya FA bhi theek hai. Marks faisla nahi,
            ishara hain.
          </li>
          <li>
            <strong>Aage kya banna hai?</strong> — Doctor banna hai to
            Pre-Medical; software engineer banna hai to ICS ya
            Pre-Engineering; business karna hai to ICom.
          </li>
        </ol>
        <p className="text-sm mt-3">
          Abhi bhi confuse hain?{" "}
          <Link href="/counselling" className="text-emerald-700 underline">
            Career Counselling Quiz
          </Link>{" "}
          den — 20 sawalon se aapka interest nikal kar degree suggest
          karega.
        </p>
      </section>

      {/* After Inter */}
      <section className="bg-emerald-50 border border-emerald-200 rounded p-6 mt-8">
        <h2 className="font-bold text-lg">Inter ke baad kya karen?</h2>
        <ol className="list-decimal list-inside text-sm mt-2 space-y-2">
          <li>
            <strong>Apna stream dekhen</strong> — Inter ke stream se pata
            chalta hai ke konsi degrees kar sakte hain. Quiz mein stream
            select karke dekhen.
          </li>
          <li>
            <strong>Degrees explore karen</strong> —{" "}
            <Link href="/degrees" className="text-emerald-700 underline">
              All degrees
            </Link>{" "}
            mein har degree ki detail hai: industries, countries aur
            scholarships.
          </li>
          <li>
            <strong>Universities dekhen</strong> —{" "}
            <Link href="/universities" className="text-emerald-700 underline">
              Explore Universities
            </Link>{" "}
            mein Pakistan ki 286 HEC-recognised universities hain — province
            aur public/private ke hisaab se.
          </li>
          <li>
            <strong>Admission ki tayyari karen</strong> — entry test, merit
            lists aur deadlines university ki official website par check
            karen. Fees har saal badalti hain — official schedule dekhen.
          </li>
          <li>
            <strong>Scholarships check karen</strong> — degree page par
            verified scholarships ki list hai (HEC Need-Based, PEEF, BISP
            waghera).
          </li>
        </ol>
      </section>

      <p className="text-xs text-slate-400 mt-6">
        Ye general guidance hai — har university ki admission policy alag
        hoti hai. Final faisla hamesha university ke official prospectus se
        check karke karen.
      </p>
    </div>
  );
}
