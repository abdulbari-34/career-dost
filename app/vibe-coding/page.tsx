import Link from "next/link";

/**
 * Career Dost v2 — Vibe Coding guide (spec pages 8–9).
 * Editorial / general knowledge: real tools, what each is good for,
 * and how to write prompts. Pricing changes often — the page links
 * to official sites instead of publishing prices.
 */

const TOOLS: Array<{
  name: string;
  bestFor: string;
  note: string;
  link: string;
}> = [
  {
    name: "Cursor",
    bestFor: "Code likhna aur badalna (AI editor)",
    note: "VS Code jaisa editor, AI built-in. Codebase ko samajh kar suggestions deta hai. Beginners ke liye sab se asaan shuruaat.",
    link: "https://cursor.com",
  },
  {
    name: "Muse",
    bestFor: "Terminal / command line se coding",
    note: "Anthropic ka CLI agent — poori project ko parh kar kaam karta hai. Developers ke liye powerful, lekin pehle terminal seekhna parta hai.",
    link: "https://claude.com/product/claude-code",
  },
  {
    name: "v0 (Vercel)",
    bestFor: "Website ka UI banana",
    note: "Prompt likhen, website ka design aur code mil jayega. Landing pages aur dashboards ke liye behtareen.",
    link: "https://v0.app",
  },
  {
    name: "Bolt.new",
    bestFor: "Poori app banana (browser mein)",
    note: "Browser mein hi full-stack app banata hai — frontend + backend. Koi install nahi karna parta.",
    link: "https://bolt.new",
  },
  {
    name: "Lovable",
    bestFor: "Idea se app banana (no-code feel)",
    note: "Idea likhen, app ban jayegi — non-technical doston ke liye bhi asaan. Small projects aur prototypes ke liye acha.",
    link: "https://lovable.dev",
  },
  {
    name: "Replit Agent",
    bestFor: "Seekhna + banana (aik hi jagah)",
    note: "Code, run aur deploy — sab browser mein. Students ke liye acha kyunki setup ki pareshani nahi.",
    link: "https://replit.com",
  },
  {
    name: "Windsurf",
    bestFor: "Code editor + AI agent",
    note: "Cursor jaisa AI editor — free tier bhi hai. Code likhne aur samajhne mein madad karta hai.",
    link: "https://windsurf.com",
  },
  {
    name: "ChatGPT / Claude (chat)",
    bestFor: "Seekhna, samajhna aur chhote code",
    note: "Sawal poochhen, code samjhayen, error samjhayen — seekhne ka sab se asaan tareeqa. Bara project seedha chat se nahi banta.",
    link: "https://chatgpt.com",
  },
];

const PROMPT_RULES: Array<{ title: string; detail: string }> = [
  {
    title: "1. Pehle bataen ke kya banana hai — aik line mein",
    detail:
      "Ghalat: 'Mujhe website banao.' Sahi: 'Mujhe aik simple hostel expense tracker website banao — student apna kharcha add kare, total dekhe, aur list download kar sake.'",
  },
  {
    title: "2. Kaun use karega, ye bataen",
    detail:
      "'Hostel ke students use karenge, phone par chalni chahiye, Roman Urdu mein buttons hon.' — jitna context, utna behtar result.",
  },
  {
    title: "3. Chhote hisson mein mangen",
    detail:
      "Poora project aik prompt mein na mangen. Pehle design, phir aik page, phir doosra feature. Chhote steps = kam ghaltiyan.",
  },
  {
    title: "4. Ghalti par wapas batayen — dobara shuru na karen",
    detail:
      "'Ye button kaam nahi kar raha — jab click karen to total update nahi hota.' AI ko ghalti batayen, wo theek karega. Har baar naya prompt likhna waqt zaya karta hai.",
  },
  {
    title: "5. Code ko samajh kar len — andha copy na karen",
    detail:
      "AI se poochhen 'ye line kya kar rahi hai?' — jab tak samajh na aye, aage na barhen. Exam aur interview mein aapko khud samajhna hoga.",
  },
];

export default function VibeCodingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Vibe Coding — Complete Guide</h1>
      <p className="text-sm text-slate-500 mt-1">
        AI ke aane ke baad coding ka tareeqa badal gaya — ab aap bataen ke
        kya banana hai, AI code likhe. Ye guide batayegi ke kahan se shuru
        karen, konsa tool kis kaam ke liye acha hai, aur prompt engineering
        kaise karen — taake aap vibe coder ban saken.
      </p>

      {/* Where to start */}
      <section className="bg-white border rounded p-6 mt-6">
        <h2 className="font-bold text-lg">Kahan se start karen?</h2>
        <ol className="list-decimal list-inside text-sm mt-2 space-y-2">
          <li>
            <strong>Pehle basics seekhen</strong> — variables, loops,
            functions ({" "}
            <Link href="/learn/bs-computer-science" className="text-emerald-700 underline">
              BS CS Basic track
            </Link>
            ). AI tabhi madad karta hai jab aap ko pata ho ke kya mangna hai.
          </li>
          <li>
            <strong>Aik tool chunen</strong> — neeche comparison dekhen.
            Shuru mein Cursor ya Bolt.new sab se asaan hain.
          </li>
          <li>
            <strong>Chhota project banayen</strong> — calculator, todo list,
            ya marksheet app. Pehla project chhota hona chahiye.
          </li>
          <li>
            <strong>AI se code samjhen</strong> — har line ka matlab
            poochhen. Jo samajh na aye, use dobara likhwayen.
          </li>
          <li>
            <strong>GitHub par dalen</strong> — apna code GitHub par rakhen;
            yehi aapka portfolio hai.
          </li>
        </ol>
      </section>

      {/* Tools comparison */}
      <section className="mt-8">
        <h2 className="text-xl font-bold mb-3">
          Tools comparison — konsa tool kis liye acha hai?
        </h2>
        <div className="space-y-3">
          {TOOLS.map((tool) => (
            <div key={tool.name} className="bg-white border rounded p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-lg">{tool.name}</h3>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2 py-0.5 rounded">
                  {tool.bestFor}
                </span>
              </div>
              <p className="text-sm mt-2">{tool.note}</p>
              <a
                href={tool.link}
                target="_blank"
                rel="noopener"
                className="text-emerald-700 underline text-sm"
              >
                Official site →
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Prices aur free tiers badalte rehte hain — kisi bhi tool ko use
          karne se pehle uski official site par plan zaroor check karen.
        </p>
      </section>

      {/* Prompt engineering */}
      <section className="bg-white border rounded p-6 mt-8">
        <h2 className="font-bold text-lg">
          Prompt engineering — AI se sahi kaam karwana
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Vibe coding mein sab se bara skill prompt likhna hai. Acha prompt
          = acha result.
        </p>
        <div className="space-y-4 mt-4">
          {PROMPT_RULES.map((rule) => (
            <div key={rule.title}>
              <h3 className="font-semibold text-sm">{rule.title}</h3>
              <p className="text-sm mt-1">{rule.detail}</p>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 border rounded p-4 mt-4">
          <p className="text-sm font-semibold">Aik acha prompt ki misaal:</p>
          <p className="text-sm mt-1 whitespace-pre-line">
            {`"Mujhe aik simple todo list website banao.
- User task add kare, complete mark kare, delete kare.
- Tasks browser mein save hon (localStorage).
- Design simple aur mobile-friendly ho.
- Code HTML, CSS aur JavaScript mein likho, aur har hissa samjha kar do."`}
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-emerald-50 border border-emerald-200 rounded p-6 mt-8">
        <h2 className="font-bold text-lg">Vibe coder kaise banein? (roadmap)</h2>
        <ol className="list-decimal list-inside text-sm mt-2 space-y-1">
          <li>Basics: HTML, CSS, JavaScript (1–2 mahine)</li>
          <li>Aik AI tool seekhen aur 3 chhote projects banayen</li>
          <li>Git/GitHub seekhen aur projects online dalen</li>
          <li>Aik bara project banayen — FYP ya apni zaroorat ka app</li>
          <li>Community mein apna kaam share karen aur feedback len</li>
        </ol>
        <p className="text-sm mt-3">
          Error aaye to{" "}
          <Link href="/coding-help" className="text-emerald-700 underline">
            Coding Help
          </Link>{" "}
          mein paste karen — Roman Urdu mein samajh ayegi.
        </p>
      </section>
    </div>
  );
}
