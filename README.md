# Simit Modi — Software Engineering Portfolio

Personal software engineering portfolio for **Simit Modi** (B.E. Computer Engineering with Minor in Cybersecurity, Gujarat Technological University — Class of 2027), live at **[www.simitmodi.dev](https://www.simitmodi.dev)**.

---

## Focus & Positioning

- **Primary Focus**: Artificial Intelligence & Workflow Automation, Desktop & Systems Engineering, Cybersecurity
- **Secondary Focus**: Backend Engineering, Computer Networks, Databases, Cloud Fundamentals, Data Science
- **Supporting Capabilities**: Web interfaces, administrative dashboards, and data visualization built with TypeScript, React, and Next.js

---

## Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router, Server Components, ISR)
- **Language**: TypeScript (strict mode)
- **Styling & UI**: Tailwind CSS 3, shadcn/ui (Radix UI primitives), Lucide icons
- **Typography**: `Roboto Mono` (branding & metadata) + `Geist` / `Geist Mono` via `next/font/google`
- **Backend & CMS**: Firebase Authentication & Cloud Firestore (blog publishing, contact submissions, `/admin` dashboard, `/inbox`)
- **AI Tooling**: Google Genkit (`src/ai/`)
- **Live Integrations**:
  - Server-cached GitHub REST API (`src/lib/github.ts`, 12-hour revalidation with resilient fallback)
  - Client-isolated Ahmedabad live clock (`Asia/Kolkata`) and Open-Meteo weather widget (`src/components/shared/LiveClock.tsx`)
- **Hosting**: Firebase App Hosting (`apphosting.yaml`)

---

## Project Structure

```text
src/
  app/
    page.tsx                 # 13-section homepage (Server Component + cached GitHub summary)
    layout.tsx               # Fonts, theme init, SEO metadata & JSON-LD
    projects/page.tsx        # Searchable, filterable project archive + Engineering Foundations
    projects/[slug]/page.tsx # Dynamic engineering case studies + SVG architecture diagrams
    blog/page.tsx            # Writing index (Firestore-backed)
    blog/[slug]/page.tsx     # Article reader with reading time & sanitized HTML
    login/, admin/, inbox/   # Firebase Auth-protected CMS & contact inbox
    sitemap.ts, robots.ts    # Dynamic sitemap and crawl rules
  components/
    sections/                # Modular homepage sections
    projects/                # ProjectCard, ProjectFilters, ProjectArchitectureDiagram
    shared/                  # Navigation, LiveClock, ThemeSwitcher, PortfolioShell
    forms/                   # Zod-validated ContactForm with honeypot guard
    ui/                      # shadcn/ui components
  data/
    personal.ts              # Identity, bio, résumé links, availability toggle
    engineeringFocus.ts      # Primary focus panels
    projectsData.ts          # Verified project catalogue & Engineering Foundations
    experience.ts            # ISTE leadership & CloudThat skill-based summer training
    skills.ts                # Discipline-grouped skill matrix + project mapping
    education.ts             # B.E. Computer Engineering & Cybersecurity Minor
    exploring.ts             # Active exploration & areas of interest
    achievements.ts          # Verified awards & hackathon participation
    blogIdeas.ts             # Unpublished article concepts
```

---

## Local Development

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run dev
```

Optional environment variables:
- `GITHUB_TOKEN`: Server-side token to raise GitHub REST API rate limits for `src/lib/github.ts` (never exposed to client bundles).
- `GOOGLE_GENAI_API_KEY`: For local Genkit AI flows (`npm run genkit:dev`).

---

## Author

- **Simit Modi** — Ahmedabad, Gujarat, India
- **Website**: [simitmodi.dev](https://www.simitmodi.dev)
- **GitHub**: [@simitmodi](https://github.com/simitmodi)
- **LinkedIn**: [linkedin.com/in/simitmodi](https://www.linkedin.com/in/simitmodi/)
