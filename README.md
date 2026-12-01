# Career Dost 🎓

**Career Dost** is a national-level platform for Pakistani students:

1. **Career Counselling** — after Matric / Intermediate, which degree should you pick? Interests, jobs, verified salary figures, Gulf / Europe opportunities, scholarships.
2. **Degree Guidance** — semester-wise help inside your degree (starting with BS Computer Science + one Agriculture degree).
3. **Coding Help** — paste a coding error, get the explanation in **Roman Urdu**, plus YouTube search keywords and links. Your history is saved.
4. **Communities** — one community per field (BS CS, Agriculture, …) plus a general counselling community for students who haven't chosen yet.
5. **FYP Showcase** — final-year projects that used to stay locked in departments, now live for other students to get inspired and build further.

Degree data comes from the **MNSUAM Prospectuses 2025-26** (31 undergraduate entries + 36 postgraduate programmes). Salary / jobs / scholarship figures are published **only after verification** — unverified values show as "TBD — verify before publish".

> This is the Next.js rebuild of Career Dost. The first build was Laravel, but Hostinger's **Web App** hosting supports only JavaScript/Node frameworks (React, Next.js, Vue, Nuxt, Vite, Express, NestJS, Fastify — no Laravel/PHP), so the app was rebuilt to fit that flow exactly: a standard Next.js app, `npm run build` + `npm start`, Node 18/20/22/24.

## Tech stack

- **Next.js 16** (App Router, TypeScript) + **React 19** + **Tailwind CSS 4**
- **Prisma 6** + **MySQL** — Hostinger Web App hosting provisions a managed MySQL database (see `DATABASE_URL` below)
- **Auth.js (NextAuth v5)** — email + password login (Credentials provider, JWT sessions, bcryptjs hashing)
- **AI via API** — Gemini API for Roman-Urdu error explanations + counselling (keys in env only; rule-based fallbacks until wired)

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and fill in your local MySQL
cp .env.example .env

# 3. Create the tables + seed the MNSUAM data (needs a reachable MySQL)
npx prisma migrate dev
npm run prisma:seed

# 4. Run the dev server
npm run dev        # http://localhost:3000
```

Other useful commands:

```bash
npm run build      # prisma generate + next build (production build)
npm start          # serves the production build (respects the PORT env var)
npm run lint       # eslint
npx prisma validate   # validate prisma/schema.prisma
npx prisma generate   # regenerate the Prisma Client
```

## Deploy on Hostinger Web App hosting

Hostinger's **Web App** flow auto-detects the framework from the repo, installs dependencies, builds the app, and deploys it from GitHub. It provisions a **managed MySQL database** and exposes the connection string as an environment variable.

1. **Connect the GitHub repo** in hPanel → Web App → connect this repository (branch `main`). Hostinger detects **Next.js** automatically. Build command: `npm run build`. Start command: `npm start`.
2. **Set the environment variables** in the Web App settings:

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | The managed MySQL connection string Hostinger provides (format `mysql://user:password@host:3306/dbname`). If Hostinger exposes separate `DB_HOST` / `DB_USER` / `DB_PASSWORD` / `DB_NAME` variables instead, compose the URL from them. |
   | `NEXTAUTH_SECRET` | A random secret — generate with `openssl rand -base64 32` |
   | `NEXTAUTH_URL` | The public URL of the deployed app (e.g. `https://career-dost-xxxx.hostingersite.com`) |
   | `GEMINI_API_KEY` | (Optional for now) Gemini API key — until set, the coding helper stores errors with a placeholder explanation (`pending_ai`) and counselling uses rule-based tag matching |
   | `GEMINI_MODEL` | `gemini-2.0-flash` (default) |
   | `YOUTUBE_API_KEY` | (Optional) YouTube Data API key for video links on the coding helper |

3. **Create the tables + seed the data** (one-time, after the first deploy) in the Web App terminal:

   ```bash
   npm run db:setup
   # = npx prisma migrate deploy && npx tsx prisma/seed.ts
   # Seeds 67 MNSUAM degrees (31 UG + 36 PG), 38 CS subjects, 3 communities, 1 guidance article.
   ```

   Re-running `db:setup` is safe — the seed uses upserts, so it will not duplicate rows.

4. **Verify**: open the app URL — the homepage should show "Career Dost", the degree counts (31 undergraduate · 36 postgraduate), and `/degrees` should list all programmes.

### Why pages are `force-dynamic`

Every page that reads the database exports `export const dynamic = "force-dynamic"`. This is deliberate: Hostinger builds the app **before** the database exists, and Next.js would otherwise try to prerender those pages at build time and fail on the database connection. With `force-dynamic`, pages render on request, so `npm run build` never touches the database. The build only needs `prisma generate` (run automatically by the `build` script and by `postinstall`).

## Auth approach (documented choice)

- **Credentials provider + JWT sessions.** Students sign up with email + password (bcryptjs, 12 rounds); sign-in checks the hash in the database and issues a signed JWT.
- **No Prisma adapter is used — deliberately.** The adapter is only needed for OAuth providers. With a Credentials provider + JWT, the user is looked up directly at sign-in and everything the session needs lives in the JWT, so no `Account` / `Session` / `VerificationToken` tables are required. This keeps the Hostinger deploy (migrations + seed) simpler and more reliable. If OAuth providers (Google etc.) are added later, switch to the database session strategy + `@auth/prisma-adapter` and add the standard Auth.js tables to `prisma/schema.prisma`.
- Protected actions (saving coding errors, community posts, FYP submissions) require a signed-in session; public pages (degrees, guides, counselling, showcase) work without login.

## Data honesty rules

- **No invented data.** No UG course rows (prospectus tables are embedded images, not text), no salaries, no scholarships, no course outlines (none exist in the prospectus). Unverified values render as "TBD — verify before publish".
- Salary / jobs / scholarship figures are published only after verification, with a source + "last updated" date (Phase 2 content work).
- The coding helper never shows a fake AI explanation: until `GEMINI_API_KEY` is set, rows stay `pending_ai` with a clear placeholder message.

## Project structure

```
app/                  App Router pages (all 5 pillars + auth)
  api/                Route handlers (degrees, auth, register, coding-help, community posts, fyp)
  degrees/            Degree explorer + detail
  guide/              Semester guides (/guide/[degree]/semester-[n])
  counselling/        Quiz + rule-based results
  coding-help/        Error helper + history
  communities/        Field communities + posts
  fyp/                Showcase + submit form
  login/ register/    Auth pages
auth.ts               Auth.js config (Credentials + JWT)
lib/                  prisma client, coding-helper helpers
prisma/
  schema.prisma       MySQL schema (8 models, ported from the Laravel build)
  seed.ts             MNSUAM seed data (67 degrees, 38 subjects, 3 communities, 1 article)
```

## Still TODO (Phase 2)

- **Gemini API wiring** — `lib/coding.ts` `explainViaAi()` + counselling augmentation (both stubbed with TODOs); the coding helper currently stores errors with a clear placeholder, never a fake explanation.
- **YouTube Data API** — video links (keyword helper is rule-based for now; results will be cached).
- **UG course rows** — need the OCR/manual pass over the prospectus image tables.
- **Admin area** — FYP/community moderation UI (status flow exists in the models).
- **Email verification / password reset** — tables exist in the design; UI not built yet.
- **Vite-style compiled assets** — Tailwind 4 via PostCSS for now; no custom CSS build step needed.
