/**
 * Career Dost v2 — curated common-errors knowledge base.
 *
 * No Gemini API key exists yet, so the coding helper answers common
 * beginner errors from THIS curated KB (human-written, Roman Urdu),
 * instead of faking an AI answer. Entries it does not cover still go
 * to the honest "AI explanation pending" state (Phase 2).
 *
 * Each entry: match patterns (lowercase substrings), language hint,
 * title, Roman Urdu explanation, correct code, a simple desi example,
 * and YouTube search keywords (plain search links — no API key).
 */

export type ErrorKbEntry = {
  id: string;
  /** lowercase substrings; a match on ANY pattern matches the entry */
  patterns: string[];
  language: string;
  title: string;
  explanation: string;
  correctCode: string;
  desiExample: string;
  youtubeKeywords: string[];
};

export const ERROR_KB: ErrorKbEntry[] = [
  {
    id: "python-indentation",
    patterns: ["indentationerror", "unexpected indent", "expected an indented block"],
    language: "Python",
    title: "IndentationError — ghalat indentation",
    explanation:
      "Python mein code ke hisse (blocks) space se bante hain, brackets se nahi. Jab aap if, for ya function ke andar wali line ko sahi space nahi dete, to Python kehta hai 'IndentationError'. Har block ke andar ki lines aik hi level par (aam tor par 4 spaces) honi chahiye — kabhi space, kabhi tab mix na karen.",
    correctCode: "if marks >= 50:\n    print('Pass')\nelse:\n    print('Fail')",
    desiExample:
      "Jaise daftar mein har kaam apni line mein hota hai — agar aik file ghalat shelf par rakh di to dhoondhna mushkil. Python bhi har line ko uski sahi jagah (indentation) par chahta hai.",
    youtubeKeywords: ["Python indentation error fix for beginners", "Python indent error in Roman Urdu"],
  },
  {
    id: "python-nameerror",
    patterns: ["nameerror", "name is not defined"],
    language: "Python",
    title: "NameError — naam define nahi hua",
    explanation:
      "Aap ne aik aisa naam (variable ya function) use kiya jo abhi tak banaya hi nahi gaya — ya uska naam ghalat likha (spelling ya capital/small ka farq). Python pehle us naam ko dhoondhta hai; na mile to 'NameError' deta hai. Pehle variable ko value den, phir use karen. Yaad rakhen: Python mein 'Marks' aur 'marks' do alag naam hain.",
    correctCode: "marks = 85\nprint(marks)  # pehle define, phir use",
    desiExample:
      "Jaise aap kisi dost ko uske naam se bulayen jo class mein hai hi nahi — koi jawab nahi ayega. Pehle naam likhwayen (define karen), phir bulayen.",
    youtubeKeywords: ["Python NameError name is not defined fix", "Python variable not defined error beginners"],
  },
  {
    id: "python-typeerror",
    patterns: ["typeerror", "unsupported operand", "can only concatenate str"],
    language: "Python",
    title: "TypeError — ghalat type ka istemal",
    explanation:
      "Aap ne do aisi cheezein jorne ya hisaab karne ki koshish ki jo aik doosre se nahi milti — jaise number aur text (string) ko jorna. Python number ko number se, text ko text se jorta hai. input() hamesha text deta hai — usay int() ya float() se number mein badlen, phir hisaab karen.",
    correctCode: "age = int(input('Age: '))\nprint(age + 5)  # text ko pehle number banaya",
    desiExample:
      "Jaise 5 kilo aalu aur 2 kilo cheeni ko aik hi dabbe mein daal kar '7 kilo' kehna ghalat hai — dono alag cheezein hain. Pehle dono ko aik jaisa banayen.",
    youtubeKeywords: ["Python TypeError fix for beginners", "Python string int error fix"],
  },
  {
    id: "python-indexerror",
    patterns: ["indexerror", "list index out of range"],
    language: "Python",
    title: "IndexError — list se bahar ka number",
    explanation:
      "List mein cheezein 0 se shuru hoti hain — pehli cheez index 0, doosri 1, aur aakhri cheez ka index hamesha list ki lambai se aik kam hota hai. Agar aap list ki lambai se barabar ya zyada index mangen to 'IndexError' ata hai. Yaad rakhen: 3 cheezon wali list ke index sirf 0, 1, 2 hain — 3 nahi.",
    correctCode: "fruits = ['aam', 'kela', 'seb']\nprint(fruits[2])  # aakhri cheez, index 2",
    desiExample:
      "Jaise aik dabbe mein 3 aam hon aur aap chauthe aam ke liye haath dalen — haath khaali ayega. List mein bhi sirf utni cheezein hain jitni daali hain.",
    youtubeKeywords: ["Python list index out of range fix", "Python IndexError explained beginners"],
  },
  {
    id: "cpp-semicolon",
    patterns: ["expected ';'", "expected ;", "missing ';'", "expected ‘;’"],
    language: "C++",
    title: "Missing semicolon (;) — C++ mein line ka end",
    explanation:
      "C++ mein har statement ke end par semicolon (;) lagana zaroori hai. Agar aik line ke end par ; bhool jayen to compiler agli line par error dikhata hai — is liye error wali line se aik line pehle bhi check karen. Ye beginner ki sab se aam ghalti hai.",
    correctCode: 'int marks = 85;\ncout << marks;',
    desiExample:
      "Jaise Urdu mein jumla khatam karne ke liye full stop lagta hai — C++ mein jumla (statement) khatam karne ke liye semicolon lagta hai. Baghair is ke compiler ko pata hi nahi chalta ke baat khatam hui.",
    youtubeKeywords: ["C++ expected semicolon error fix", "C++ semicolon error beginners"],
  },
  {
    id: "cpp-undeclared",
    patterns: ["was not declared", "undeclared identifier", "identifier not found"],
    language: "C++",
    title: "Undeclared identifier — naam pehle declare nahi kiya",
    explanation:
      "Aap ne aik variable ya function use kiya jo abhi tak declare hi nahi hua — ya uska naam ghalat likha. C++ mein cheez pehle declare (ya define) karni hoti hai, phir use karni hoti hai. Spelling aur capital/small letters bhi check karen — 'Marks' aur 'marks' alag hain.",
    correctCode: "int marks = 85;\ncout << marks;",
    desiExample:
      "Jaise register mein naam likhwaye baghair haazri lagana — teacher ke paas aapka naam hi nahi. Pehle naam likhwayen (declare karen), phir haazri (use) hogi.",
    youtubeKeywords: ["C++ was not declared in this scope fix", "C++ undeclared identifier error"],
  },
  {
    id: "cpp-segfault",
    patterns: ["segmentation fault", "segfault"],
    language: "C++",
    title: "Segmentation fault — ghalat memory ko chhoona",
    explanation:
      "Aapka program us memory ko chhoo raha hai jo uski nahi hai — aam tor par khaali (null) pointer use karne se, ya array ki had se bahar jaane se. Ye error aam tor par pointer ko baghair value diye use karne, ya array ke size se zyada index mangne par ata hai. Apne pointers ko hamesha kisi cheez ki taraf point karwayen, aur array ke index ko size se kam rakhen.",
    correctCode: "int arr[3] = {1, 2, 3};\n// sirf arr[0], arr[1], arr[2] — arr[3] ghalat hai",
    desiExample:
      "Jaise aap ghalat ghar ki ghanti bajayen — woh ghar aapka nahi, to masla hoga. Pointer bhi sirf us memory ki taraf ishara kare jo aapki hai.",
    youtubeKeywords: ["C++ segmentation fault fix beginners", "segmentation fault in C++ explained"],
  },
  {
    id: "java-cannot-find-symbol",
    patterns: ["cannot find symbol", "cannot resolve symbol"],
    language: "Java",
    title: "Cannot find symbol — Java ko naam nahi mila",
    explanation:
      "Java ko aik aisa naam nahi mila jo aap ne likha — aam tor par spelling ki ghalti, variable declare kiye baghair use karna, ya ghalat capital/small letters. Java mein naam case-sensitive hote hain: 'system' aur 'System' alag hain. Pehle variable declare karen, phir use karen.",
    correctCode: 'int marks = 85;\nSystem.out.println(marks);',
    desiExample:
      "Jaise aap kisi ko 'Ali' keh kar bulayen jabke uska naam 'Aly' hai — woh peeche nahi dekhega. Java bhi naam ko bilkul waisa hi chahta hai jaisa declare kiya tha.",
    youtubeKeywords: ["Java cannot find symbol error fix", "Java cannot find symbol variable beginners"],
  },
  {
    id: "java-nullpointer",
    patterns: ["nullpointerexception", "null pointer"],
    language: "Java",
    title: "NullPointerException — khaali cheez ko use karna",
    explanation:
      "Aap ne aik aisi cheez (object ya variable) ko use kiya jiski value abhi 'null' hai — yani wo khaali hai, usmein kuch hai hi nahi. Java khaali cheez par kaam nahi kar sakta. Object ko use karne se pehle usay 'new' se banayen, ya check karen ke wo null to nahi.",
    correctCode: 'String name = "Ali";\nSystem.out.println(name.length());  // pehle value di, phir use kiya',
    desiExample:
      "Jaise khaali dabba khol kar usmein se aam nikalna — dabba khaali hai to kuch nahi milega. Pehle dabbe mein aam daalen (value den), phir nikalen.",
    youtubeKeywords: ["Java NullPointerException fix beginners", "NullPointerException explained Java"],
  },
  {
    id: "js-undefined-property",
    patterns: ["cannot read properties of undefined", "cannot read property", "undefined is not a function", "is not a function"],
    language: "JavaScript",
    title: "Cannot read properties of undefined — cheez mili hi nahi",
    explanation:
      "Aap ne aik aisi cheez ki property (ya function) mangi jo 'undefined' hai — yani wo cheez maujood hi nahi. Aam tor par spelling ki ghalti se, ya jab data abhi tak aaya hi nahi (jaise API se pehle). Pehle check karen ke cheez maujood hai ya nahi — '?.' (optional chaining) bhi use kar sakte hain.",
    correctCode: "const user = { name: 'Ali' };\nconsole.log(user.name); // user maujood hai, phir property mangi",
    desiExample:
      "Jaise kisi ke ghar ja kar darwaza khatkhatana, jabke wahan ghar hi nahi — pehle ghar hona chahiye, phir darwaza. Pehle cheez ka hona confirm karen.",
    youtubeKeywords: ["JavaScript cannot read properties of undefined fix", "undefined is not a function JavaScript fix"],
  },
  {
    id: "general-syntax",
    patterns: ["syntaxerror", "syntax error", "invalid syntax", "parse error"],
    language: "General",
    title: "SyntaxError — likhne mein ghalti",
    explanation:
      "Aap ne code aise likha jo us language ke rules ke mutabiq nahi — jaise bracket band karna bhool gaye, quotes band nahi kiye, ya keyword ghalat likha. Error wali line ko ghaur se dekhen: aksar masla us line se aik line pehle hota hai (jaise khula hua bracket). Brackets aur quotes ko joron mein band karna seekhen.",
    correctCode: "print('Assalam-o-Alaikum')  # dono quotes band hain",
    desiExample:
      "Jaise Urdu mein jumla likhte hue aik bracket khol kar band karna bhool jayen — parhne wala confuse ho jayega. Code mein bhi har khuli cheez band karni hoti hai.",
    youtubeKeywords: ["syntax error fix for beginners programming", "invalid syntax Python fix"],
  },
  {
    id: "general-import",
    patterns: ["modulenotfounderror", "no module named", "importerror", "cannot find module", "module not found"],
    language: "General",
    title: "Module not found — library install nahi hai",
    explanation:
      "Aap ne aik library (module) mangi jo is waqt install nahi hai, ya uska naam ghalat likha hai. Pehle naam ki spelling check karen. Agar naam sahi hai to library install karni hogi — Python mein 'pip install <naam>' se, JavaScript mein 'npm install <naam>' se. Kabhi kabhi file ka naam library ke naam se takra jata hai — apni file ka naam library jaisa na rakhen.",
    correctCode: "# Python: pip install requests\nimport requests  # install ke baad kaam karega",
    desiExample:
      "Jaise dukaan se cheez mangna jo dukaan mein hai hi nahi — pehle wo cheez dukaan mein laani hogi (install karni hogi), phir milegi.",
    youtubeKeywords: ["ModuleNotFoundError fix Python", "module not found error fix JavaScript"],
  },
  {
    id: "general-filenotfound",
    patterns: ["filenotfounderror", "no such file or directory", "file not found"],
    language: "General",
    title: "FileNotFoundError — file nahi mili",
    explanation:
      "Aap ne aik file kholne ki koshish ki jo us jagah maujood nahi — aam tor par file ka naam ghalat likha, ya file doosri folder mein hai, ya rasta (path) ghalat diya. Pehle check karen ke file waqai usi folder mein hai jahan se code chal raha hai. File ka naam aur extension (.txt, .csv) dono sahi likhen.",
    correctCode: "# pehle check karen file kis folder mein hai\n# phir sahi rasta den: open('data/marks.txt')",
    desiExample:
      "Jaise aap kisi se kahein 'wo kitaab lao' jabke kitaab doosre kamre mein hai — pehle sahi kamra (folder) aur sahi naam batana hoga.",
    youtubeKeywords: ["Python FileNotFoundError fix", "no such file or directory error fix"],
  },
  {
    id: "general-infinite-loop",
    patterns: ["infinite loop", "program hangs", "program not responding", "takes too long"],
    language: "General",
    title: "Infinite loop — program rukta hi nahi",
    explanation:
      "Aapka loop kabhi khatam nahi hota — is liye program chalta rehta hai aur rukta nahi. Aam tor par loop ki condition hamesha sach rehti hai, ya loop ke andar wali value badalti hi nahi. Loop ke andar hamesha aisi line honi chahiye jo condition ko aahista aahista ghalat ki taraf le jaye (jaise i = i + 1). Program rokne ke liye Ctrl + C dabayen.",
    correctCode: "i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1  # ye line loop ko khatam karti hai",
    desiExample:
      "Jaise chakkar (gol ghumne wala darwaza) mein phans jana — agar bahar nikalne ka rasta na ho to ghoomte hi rahenge. Loop mein bhi bahar nikalne ki shart (condition) honi chahiye.",
    youtubeKeywords: ["infinite loop fix programming beginners", "while loop never ends fix"],
  },
];

/** Find the first KB entry whose patterns match the error text. */
export function findKbEntry(errorText: string): ErrorKbEntry | null {
  const lower = errorText.toLowerCase();
  for (const entry of ERROR_KB) {
    if (entry.patterns.some((p) => lower.includes(p))) {
      return entry;
    }
  }
  return null;
}

/** Plain YouTube search links for keywords (no API key needed). */
export function youtubeSearchLinks(keywords: string[]): string[] {
  return keywords.map(
    (k) =>
      `https://www.youtube.com/results?search_query=${encodeURIComponent(k)}`,
  );
}
