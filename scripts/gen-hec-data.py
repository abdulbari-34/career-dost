#!/usr/bin/env python3
"""Generate Career Dost v2 data files from the HEC research JSONs.

Inputs (research, 1 Dec 2026):
  - hec-universities.json: 286 HEC-recognised universities
  - scholarships.json: 9 verified scholarships

Outputs:
  - prisma/hec-universities-data.ts (seed data for seed.ts)
  - lib/scholarships.ts (verified scholarships for degree pages)

Rules: names copied verbatim from the JSON. Province/sector nulls
become "Unknown"/"unknown" (never guessed). MNSUAM is enriched with
verified facts (website, est. 2012, description). Entries with a
'notes' field in the JSON are seeded WITHOUT the note (method note:
verify before showing as fact).
"""
import json
import re
import sys

BASE = "/home/hatch/workspace/goals/career-dost-national-student-career-platform/files"
OUT = "/home/hatch/workspace/career-dost-next"

def slugify(v: str) -> str:
    v = v.lower().replace("@", " at ")
    v = re.sub(r"[^a-z0-9]+", "-", v).strip("-")
    return v

def ts_str(v):
    if v is None:
        return "null"
    return json.dumps(v, ensure_ascii=False)

def sql_str(v):
    if v is None:
        return "NULL"
    return "'" + v.replace("'", "''") + "'"

# ---------- universities ----------
data = json.load(open(f"{BASE}/hec-universities.json"))
unis = data["universities"]
assert len(unis) == 286, len(unis)

rows = []
for u in unis:
    name = u["name"]
    slug = slugify(name)
    city = u.get("city")
    province = u.get("province") or "Unknown"
    sector = u.get("sector") or "unknown"
    short = None
    website = None
    est = None
    desc = None
    if "Nawaz Shareef" in name:
        short = "MNSUAM"
        website = "https://mnsuam.edu.pk"
        est = 2012
        desc = ("MNSUAM — Muhammad Nawaz Shareef University of Agriculture, Multan "
                "(Old Shujabad Road). Public-sector agriculture university, established 2012. "
                "Career Dost ke saare degree programmes isi university ke Prospectus 2025-26 "
                "se liye gaye hain.")
    rows.append({
        "name": name, "slug": slug, "shortName": short, "province": province,
        "type": sector, "city": city, "website": website,
        "establishedYear": est, "description": desc,
    })

assert len({r["slug"] for r in rows}) == 286, "slug collision"

ts_lines = [
    "/**",
    " * HEC-recognised universities of Pakistan (286) — GENERATED from",
    " * files/hec-universities.json (HEC official recognised list,",
    " * retrieved 2026-12-01). Names verbatim from HEC. Province/sector",
    " * nulls became \"Unknown\"/\"unknown\" — never guessed. Entries with",
    " * a 'notes' flag in the JSON are seeded WITHOUT the note (verify",
    " * before showing as fact). MNSUAM is enriched with verified facts.",
    " *",
    " * Regenerate with scripts/gen-hec-data.py — do not hand-edit.",
    " */",
    "",
    "export type HecUniversityRow = {",
    "  name: string;",
    "  slug: string;",
    "  shortName: string | null;",
    "  province: string;",
    "  type: string;",
    "  city: string | null;",
    "  website: string | null;",
    "  establishedYear: number | null;",
    "  description: string | null;",
    "};",
    "",
    "export const HEC_UNIVERSITIES: HecUniversityRow[] = [",
]
for r in rows:
    ts_lines.append(
        "  { name: %s, slug: %s, shortName: %s, province: %s, type: %s, city: %s, website: %s, establishedYear: %s, description: %s },"
        % (
            ts_str(r["name"]), ts_str(r["slug"]), ts_str(r["shortName"]),
            ts_str(r["province"]), ts_str(r["type"]), ts_str(r["city"]),
            ts_str(r["website"]),
            "null" if r["establishedYear"] is None else str(r["establishedYear"]),
            ts_str(r["description"]),
        )
    )
ts_lines.append("];")
open(f"{OUT}/prisma/hec-universities-data.ts", "w", encoding="utf-8").write("\n".join(ts_lines) + "\n")

# SQL multi-row INSERT (batched 50 per statement) for v2-migration.sql
sql_parts = []
for i in range(0, len(rows), 50):
    batch = rows[i:i + 50]
    vals = []
    for r in batch:
        vals.append(
            "(%s, %s, %s, %s, %s, %s, %s, %s, %s, 'active', NOW(3), NOW(3))"
            % (
                sql_str(r["name"]), sql_str(r["slug"]), sql_str(r["shortName"]),
                sql_str(r["province"]), sql_str(r["type"]), sql_str(r["city"]),
                sql_str(r["website"]),
                "NULL" if r["establishedYear"] is None else str(r["establishedYear"]),
                sql_str(r["description"]),
            )
        )
    sql_parts.append(
        "INSERT INTO `universities` (`name`, `slug`, `shortName`, `province`, `type`, `city`, `website`, `establishedYear`, `description`, `status`, `createdAt`, `updatedAt`) VALUES\n"
        + ",\n".join(vals) + ";"
    )
open("/tmp/hec-universities-insert.sql", "w", encoding="utf-8").write("\n\n".join(sql_parts) + "\n")

# ---------- scholarships ----------
sch = json.load(open(f"{BASE}/scholarships.json"))["scholarships"]
assert len(sch) == 9, len(sch)
s_lines = [
    "/**",
    " * Verified scholarships for Pakistani students — GENERATED from",
    " * files/scholarships.json (official sources: HEC, provincial",
    " * governments, fund sites; retrieved 2026-12-01). Deadlines and",
    " * stipends change every cycle — the UI must show each entry's",
    " * official link and a 'verify before applying' note, and must",
    " * never show a passed deadline as open. The PM Laptop Scheme is",
    " * NOT a scholarship and is deliberately NOT listed here.",
    " *",
    " * Regenerate with scripts/gen-hec-data.py — do not hand-edit.",
    " */",
    "",
    "export type Scholarship = {",
    "  name: string;",
    "  provider: string;",
    "  status: string;",
    "  level: string;",
    "  whatItCovers: string;",
    "  whoCanApply: string;",
    "  howToApply: string;",
    "  officialLink: string;",
    "};",
    "",
    "export const SCHOLARSHIPS: Scholarship[] = [",
]
for s in sch:
    s_lines.append("  {")
    for key, jkey in [
        ("name", "name"), ("provider", "provider"), ("status", "status"),
        ("level", "level"), ("whatItCovers", "what_it_covers"),
        ("whoCanApply", "who_can_apply"), ("howToApply", "how_to_apply"),
        ("officialLink", "official_link"),
    ]:
        s_lines.append(f"    {key}: {ts_str(s.get(jkey) or '')},")
    s_lines.append("  },")
s_lines.append("];")
open(f"{OUT}/lib/scholarships.ts", "w", encoding="utf-8").write("\n".join(s_lines) + "\n")

print(f"universities: {len(rows)} rows -> prisma/hec-universities-data.ts + /tmp/hec-universities-insert.sql")
print(f"scholarships: {len(sch)} -> lib/scholarships.ts")
print("provinces:", sorted({r['province'] for r in rows}))
print("types:", sorted({r['type'] for r in rows}))
