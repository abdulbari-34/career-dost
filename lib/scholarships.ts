/**
 * Verified scholarships for Pakistani students — GENERATED from
 * files/scholarships.json (official sources: HEC, provincial
 * governments, fund sites; retrieved 2026-12-01). Deadlines and
 * stipends change every cycle — the UI must show each entry's
 * official link and a 'verify before applying' note, and must
 * never show a passed deadline as open. The PM Laptop Scheme is
 * NOT a scholarship and is deliberately NOT listed here.
 *
 * Regenerate with scripts/gen-hec-data.py — do not hand-edit.
 */

export type Scholarship = {
  name: string;
  provider: string;
  status: string;
  level: string;
  whatItCovers: string;
  whoCanApply: string;
  howToApply: string;
  officialLink: string;
};

export const SCHOLARSHIPS: Scholarship[] = [
  {
    name: "HEC Need-Based Scholarship",
    provider: "Higher Education Commission (HEC), Government of Pakistan",
    status: "open — rolling; each university sets its own opening/closing dates",
    level: "Undergraduate (4–5 year programmes)",
    whatItCovers: "Full university tuition fees plus a stipend of Rs 6,000 per month for the complete programme duration.",
    whoCanApply: "Financially disadvantaged students in undergraduate programmes at HEC-selected public-sector universities/degree-awarding institutions that receive HEC recurring grant. Self-finance admissions are NOT eligible. Both new and already-enrolled students in financial need can apply; need is assessed by the university's Institutional Scholarship Award Committee.",
    howToApply: "Apply at your own university's Financial Aid Office (HEC does not accept forms directly). Contact: hnbs@hec.gov.pk, 051-90808079.",
    officialLink: "https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/default.aspx",
  },
  {
    name: "BISP Undergraduate Scholarship (formerly Ehsaas Undergraduate Scholarship)",
    provider: "Higher Education Commission (HEC) under the Prime Minister's programme (Benazir Income Support Programme)",
    status: "annual rounds — check the HEC portal for the current cycle",
    level: "Undergraduate",
    whatItCovers: "100% of semester tuition fee as per actual, plus Rs 40,000 per year stipend, for 4–5 years of study. Continuation requires CGPA 2.2/4.0, passing all subjects and 90% attendance.",
    whoCanApply: "Newly admitted students on merit at HEC-recognised public-sector universities. Household monthly income up to Rs 45,000. 50% of scholarships reserved for female students; 2% for students with disabilities. Not eligible: holders of any other scholarship, distance learning, affiliated colleges, self-finance or higher-fee evening programmes, associate/Master's/BA/BSc programmes.",
    howToApply: "Apply online at ehsaas.hec.gov.pk, then submit the hard copy to your university's Financial Aid Office. The application is free — never pay anyone.",
    officialLink: "https://ehsaas.hec.gov.pk",
  },
  {
    name: "PEEF — Punjab Educational Endowment Fund Scholarships",
    provider: "Punjab Educational Endowment Fund (PEEF), Government of Punjab (est. 2009)",
    status: "2026-27 round NOT announced as of November 2026; Master's 2025-26 forms were posted December 2025 (each partner university sets its own deadline). The main Outreach programme (80% of scholarships) takes NO application — PEEF selects students from board results and contacts them directly.",
    level: "Intermediate, Graduation/BS, Master's",
    whatItCovers: "Monthly stipend (2025 rates): Intermediate Rs 2,500; Graduation/BS and professional degrees Rs 5,500; Master's Rs 7,500 (boarder Rs 9,000). Paid twice a year through the institution, till completion of the degree. Note: PEEF's published stipend table does not list tuition-fee coverage — treat any site promising '100% fee coverage' from PEEF with caution.",
    whoCanApply: "Punjab domicile. At least 60% marks in the previous annual exam (Master's level: 60% or CGPA 2.5 at graduation). Declared family income up to Rs 60,000 per month. Master's level: full-time admission at a PEEF partner university in 2025-26; students who already hold MA/MSc/MS/MPhil are ineligible for the Master's scholarship.",
    howToApply: "Outreach: no application (selected from BISE/FBISE results). Special Quota: student.peef.org.pk/specialquota. Master's: form from PEEF website or your university's financial aid office; submit to the university only — PEEF does not accept forms directly.",
    officialLink: "https://peef.org.pk/masterlevel-scholarships",
  },
  {
    name: "USAID Merit & Need-Based Scholarship (HEC)",
    provider: "USAID, administered by HEC",
    status: "CLOSED for new intake — HEC's page states it is not taking new students. The last listed round was for women in Academic Session 2021. Do NOT show this as an open scholarship; anyone asking for money to secure a place is a fraud.",
    level: "Undergraduate and Graduate (approved disciplines at 30+ partner universities)",
    whatItCovers: "Full tuition fee for the entire course, plus living expenses, transport, books and other academic costs.",
    whoCanApply: "Was for talented students with proven financial need enrolled in the first semester of approved disciplines at partner universities. 50% of seats reserved for women.",
    howToApply: "No applications are being accepted. Use the HEC Need-Based Scholarship instead.",
    officialLink: "https://www.hec.gov.pk/english/scholarshipsgrants/USAID-NeedsBased/Pages/HowToApply.aspx",
  },
  {
    name: "SEEF — Sindh Educational Endowment Fund Trust Scholarship",
    provider: "Sindh Educational Endowment Fund Trust, College Education Department, Government of Sindh (est. 2002-03)",
    status: "2026 round CLOSED — last date was 31 August 2026. Next round expected around July 2027 (not announced yet).",
    level: "Graduate and Postgraduate (MBBS, BDS, DPT, Pharmacy, BS Nursing, all Engineering, Agriculture Engineering, DVM, Business Administration, Social Sciences, IT, LLB 5-year)",
    whatItCovers: "100% of the tuition fee for one academic year (renewable subject to SEEF Board approval).",
    whoCanApply: "Sindh domicile and permanent resident, enrolled at a university/institution on the SEEF panel. Minimum GPA 2.5 or 60% marks. Parents'/guardian's annual net income up to Rs 1.5 million. Special quotas: orphans, children of government employees, minorities, students with disabilities. Not eligible: outside-panel, self-finance, overseas, distance learning, executive/part-time programmes.",
    howToApply: "Apply online at seef.sindh.gov.pk when the round opens; forms also through your institution. First confirm your university and programme are on the current SEEF panel.",
    officialLink: "https://seef.sindh.gov.pk",
  },
  {
    name: "BEEF — Balochistan Education Endowment Fund Scholarships",
    provider: "Balochistan Education Endowment Fund (BEEF), Finance Department, Government of Balochistan",
    status: "open — Out of Province Scholarships Scheme and DAE scholarship were open as of 25 November 2026 (no last date given on the official pages; your institution's BEEF focal person sets the date).",
    level: "Matric, Intermediate/DAE, Undergraduate (BS 4/5-year, ADA/ADS), Master's, MS/MPhil, PhD (Chief Minister schemes)",
    whatItCovers: "Partially funded annual stipends (regular schemes); fully funded Chief Minister schemes including the CM Merit Foreign Scholarship for PhD at QS top-100 universities (session 2027, deadline 30 April 2027). BEEF does NOT publish stipend amounts on its pages — no amount is given here.",
    whoCanApply: "Valid Balochistan local/domicile certificate. General merit: at least 60% marks or CGPA 3.0. Special quota (orphans, children of BPS 1-6 employees, minorities, students with disabilities, transgender students, women-headed families): 45% marks or CGPA 2.5. At least 75% attendance. Out-of-Province scheme: Balochistan students at public-sector universities OUTSIDE Balochistan (private institutions not eligible). 14,500 scholarships announced for 2026 across all 36 districts.",
    howToApply: "Forms on beef.org.pk or from the BEEF focal person at your college/university.",
    officialLink: "https://beef.org.pk",
  },
  {
    name: "CMEEF — Chief Minister Education Endowment Fund, Khyber Pakhtunkhwa",
    provider: "Higher Education, Archives & Libraries Department, Government of Khyber Pakhtunkhwa (Project Management Unit, Civil Secretariat Peshawar)",
    status: "annual — for the current cycle, partner universities must forward undergraduate recommendations by 15 March 2027 and graduate recommendations by 15 April 2027.",
    level: "Undergraduate (BS and professional bachelor's), Graduate Inland (MS/MPhil and PhD in Pakistan), Graduate International (PhD/DPhil at top global universities)",
    whatItCovers: "Fully funded: 100% tuition and admission charges, mandatory hostel and on-campus mess charges, textbook/study-material allowance, monthly subsistence allowance (minimum PKR 5,000/month for inland scholars), round-trip economy airfare for international doctoral candidates.",
    whoCanApply: "KP domicile only (including merged tribal districts). Family income up to Rs 100,000 per month. Undergraduate: HSSC/Intermediate with at least 1st Division, admission at an approved partner institution (e.g. NUST, LUMS, GIK, UET Peshawar, GCU Lahore, IMSciences, Aga Khan University, IBA Karachi). Graduate: 1st Division career (CGPA 3.0/4.0), GRE/GAT 50% (MS/MPhil) or 60% (PhD), age under 50. Not receiving any other scholarship.",
    howToApply: "Apply online at pmu.hed.gkp.pk and submit the hard-copy printout to your university/institute. Do not submit applications directly to the Management Unit office.",
    officialLink: "https://pmu.hed.gkp.pk/login",
  },
  {
    name: "HEEF — Higher Education Endowment Fund, Khyber Pakhtunkhwa",
    provider: "Higher Education Department, Government of Khyber Pakhtunkhwa",
    status: "annual — forms from your college's Student Financial Aid Office / Scholarship Focal Person.",
    level: "BS (4-year) only",
    whatItCovers: "College tuition, admission and standard laboratory/library fees, plus a semester/annual stipend for books and learning supplies. Renewable across all 8 semesters if CGPA, attendance and discipline are maintained.",
    whoCanApply: "KP domicile (including merged tribal districts). Only students enrolled in PUBLIC-SECTOR colleges operating directly under HED KP (not university main campuses). Regular morning-shift students admitted on open merit, typically under 25 at admission. At least 65% aggregate marks or CGPA 3.0 in the most recent exam.",
    howToApply: "Collect the form from your college's financial aid office; tuition is adjusted through college accounts, stipends are paid by cross-cheque/bank transfer.",
    officialLink: "https://hed.gkp.pk/content/heef",
  },
  {
    name: "Chinese Government Scholarship Program 2027-28 (HEC Type-A nomination)",
    provider: "China Scholarship Council (CSC), Government of China; HEC is the nominating agency for Pakistan",
    status: "OPEN — HEC portal deadline Tuesday 5 January 2027, 4:00 PM Pakistan Standard Time. Both the HEC portal (scholarship.hec.gov.pk) and the CSC portal (campuschina.org, agency number 5861) must show the application as submitted.",
    level: "Bachelor's (25 seats), Master's (21 seats), PhD (15 seats) — 61 seats total for Pakistan",
    whatItCovers: "Fully funded study at Chinese universities (tuition, accommodation, stipend and medical insurance per CSC terms).",
    whoCanApply: "Pakistani and AJK nationals. Bachelor's applicants need a USAT score (valid 6 Jan 2026 – 25 Oct 2026) and a CSCA report; Master's/PhD need a HAT score (valid 6 Jan 2025 – 25 Oct 2026), minimum 50. HAT/USAT test registration for the upcoming sitting closed 24 November 2026 (test 13 December 2026, tentative).",
    howToApply: "Apply on scholarship.hec.gov.pk (complete profile, select 'Learning Opportunities Abroad') AND on the CSC portal.",
    officialLink: "https://www.hec.gov.pk/english/scholarshipsgrants/lao/CGSP/Pages/default.aspx",
  },
];
