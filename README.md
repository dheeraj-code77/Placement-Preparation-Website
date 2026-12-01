# Career Catalyst - Placement Preparation Website

A full-stack placement preparation platform for **Career Catalyst, Disha Placement Cell, Student Technical Council, IIT Patna**. The application provides Common, Technical and Management placement quizzes for multiple academic programmes, with server-side scoring and downloadable question-bank PDFs.

## Features and Functionality

- Three quiz categories: Common Placement, Technical Placement and Management Placement
- Programme selection for AICS, CSDA, MTech, BBA and MBA
- Module-based quiz navigation and progress tracking
- Answer selection, Previous/Next navigation and quiz submission
- Server-side answer validation and attempt result calculation
- Result summaries, answer review, explanations and quiz retakes
- Three category-specific question-bank PDF downloads
- Responsive layouts for desktop, tablet and mobile
- Seeded Prisma/SQLite database for local development

## Supported Academic Programmes

| Category | Programme | Slug |
|---|---|---|
| Common | All programmes | `all` |
| Technical | BS in Artificial Intelligence and Cyber Security (AICS) | `aics` |
| Technical | BS in Computer Science and Data Analytics (CSDA) | `csda` |
| Technical | Master of Technology (MTech) | `mtech` |
| Management | Bachelor of Business Administration (BBA) | `bba` |
| Management | Master of Business Administration (MBA) | `mba` |

## Quiz Modules

The application contains 43 modules organised across all programme paths:

- **Common:** Quantitative Aptitude, Verbal Ability, Communication, GD & Speaking, Resume & Branding, HR Interview, Corporate Etiquette, Common Technical Concepts and Common Assessments
- **AICS:** Programming, DSA, Core CS, AI/ML, Cyber Security, and Projects & Interviews
- **CSDA:** Programming & DSA, Core CS, Mathematics & Statistics, Analytics & BI, ML & Predictive Modelling, and Projects & Interviews
- **MTech:** Advanced Programming, Advanced DSA, Advanced CS, System Design, Specialisation, Research Methods, and Research Interviews
- **BBA:** Fundamentals, Marketing, Finance, HR, Operations, Digital Tools, and Case Interviews
- **MBA:** Strategy, Marketing, Finance, Strategic HRM, Operations & Supply Chain, Analytics, Entrepreneurship, and Consulting

## Question Bank

The supplied question bank contains **440 questions** across **43 modules** and **6 programme records**. Module question sets are shuffled by the quiz API. Correct answers and explanations are not included in the initial quiz response; submitted answers are validated server-side.

## Technology Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 with the App Router |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Components | Radix UI and local shared UI components |
| Database | SQLite through Prisma ORM 6 |
| PDF | `pdf-lib`, `@pdf-lib/fontkit` and bundled Inter fonts |
| Package lockfiles | Bun lockfile (`bun.lock`) |

## Frontend Architecture

The client application is centred in `src/components/quiz/quiz-app.tsx`. It manages the home, programme selection, module selection, quiz and results views. The shared UI components are in `src/components/ui/`.

Styling is defined through `src/app/globals.css`, Tailwind configuration and component-level utility classes.

## Backend Architecture

The backend uses Next.js App Router API routes:

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/meta` | GET | Returns programme and module metadata |
| `/api/quiz` | GET | Loads a shuffled module quiz without correct-answer data |
| `/api/quiz/submit` | POST | Grades the submitted quiz attempt |
| `/api/pdf` | GET | Generates a category question-bank PDF |

The database client is defined in `src/lib/db.ts`.

## Database Architecture

The Prisma schema is in `prisma/schema.prisma`. It defines:

- `Programme`
- `Module`
- `Question`
- `QuizAttempt`
- `AttemptAnswer`

The default local datasource is SQLite:

```env
DATABASE_URL="file:../db/custom.db"
```

The value is relative to `prisma/schema.prisma`. `src/lib/db-url.ts` normalises relative paths for development and standalone production execution.

## PDF Generation

Server-side PDF generation is implemented in `src/lib/pdf/quiz-pdf.ts`. The `/api/pdf` route builds PDFs for `common`, `technical` and `management`, using database records and bundled fonts from `src/lib/pdf/fonts/`.

Next.js standalone output tracing includes the font assets.

## Project Folder Structure

```text
Placement-Preparation-Website/
├── db/                         # Local SQLite database directory
├── prisma/
│   └── schema.prisma           # Prisma data model
├── public/                     # Public images and icons
├── scripts/
│   ├── seed.ts                 # Rebuilds seeded question records
│   ├── validate-bank.ts        # Question-bank validation
│   └── copy-standalone-assets.mjs
├── src/
│   ├── app/
│   │   ├── api/                # Next.js API routes
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/quiz/        # Quiz feature components
│   ├── components/ui/          # Shared UI components
│   ├── data/questions/         # Programme and question-bank source
│   └── lib/
│       ├── pdf/                # PDF generator and fonts
│       ├── db.ts
│       ├── db-url.ts
│       └── api.ts
├── .env.example
├── .gitignore
├── bun.lock
├── next.config.ts
├── package.json
└── README.md
```

## Installation Requirements

- Node.js 20.9 or newer
- npm or Bun
- Git

## Local Setup

```bash
cd Placement-Preparation-Website
npm install
```

When Bun is available, the included lockfile can be used instead:

```bash
bun install --frozen-lockfile
```

Create a local environment file:

```bash
copy .env.example .env
```

PowerShell and Command Prompt both support the `.env.example` values through Prisma and Next.js. For a shell other than Windows Command Prompt, use `cp .env.example .env`.

## Database Configuration

The included `.env.example` contains the local SQLite configuration:

```env
DATABASE_URL="file:../db/custom.db"
```

Do not commit `.env`, `.env.local`, database credentials or private tokens.

## Database Migration and Seeding

Generate Prisma Client and create/update the local database:

```bash
npx prisma generate
npx prisma db push
```

Seed all 440 questions:

```bash
npx tsx scripts/seed.ts
```

The seed script is idempotent and rebuilds question records in each module.

The npm package scripts are available for equivalent setup:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

The existing `db:seed` script requires Bun to execute `scripts/seed.ts`.

## Running the Development Server

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

The build creates Next.js standalone output and copies public/static assets into the standalone directory.

## Deployment

This is a full-stack Next.js application and GitHub Pages is not suitable for the API routes or database.

For a Vercel deployment:

1. Import the GitHub repository.
2. Select Next.js as the framework preset.
3. Use `npm install` or `npm run build` as appropriate for the Vercel project.
4. Configure `DATABASE_URL` in project environment variables.
5. Use a persistent production database.
6. Build and test `/api/meta`, `/api/quiz`, `/api/quiz/submit` and `/api/pdf`.

### SQLite and Serverless Deployment

The current Prisma provider is SQLite. A local `file:../db/custom.db` database is suitable for local or persistent single-instance hosting, but it is not suitable as durable Vercel serverless storage: serverless filesystems may be ephemeral and are not shared between executions.

Deploying to Vercel therefore requires either persistent infrastructure or a Prisma database-provider migration. This project must not silently replace SQLite or remove the question bank. Switching providers and credentials requires an explicit maintenance decision and database migration.

## GitHub Repository Information

Repository name:

```text
Placement-Preparation-Website
```

Project description:

```text
A full-stack placement preparation platform featuring Common, Technical and Management quizzes for multiple academic programmes.
```

## Future Maintenance and Contribution

- Keep question-bank changes in `src/data/questions/`
- Re-run the seed script after adding or changing questions
- Validate the question-bank structure before committing changes
- Keep API response types aligned with `src/lib/types.ts`
- Preserve server-side validation; do not return correct answers before submission
- Test quiz navigation, scoring, answer review and PDF downloads after UI or API changes
- Review database migrations and provider changes before deployment
- Never commit `.env`, database files or credentials

## Credits and Acknowledgements

Developed for **Career Catalyst, Disha Placement Cell, Student Technical Council, IIT Patna**. The existing Career Catalyst branding, programme content, quiz data and PDF presentation should be preserved when maintaining the application.
