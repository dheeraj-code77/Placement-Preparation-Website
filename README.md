# Placement Preparation Website

A placement preparation platform for Career Catalyst, Disha Placement Cell, Student Technical Council, IIT Patna. It provides structured practice quizzes and question-bank downloads for Common Placement Preparation, Technical Programmes and Management Programmes.

## Features

- Three quiz categories with all existing questions and explanations
- Programme- and module-specific quiz selection
- Shuffled questions and answer options for each attempt
- Timed quizzes with progress, Previous/Next navigation and question palette
- In-browser answer checking, score calculation and answer review
- Correct, incorrect and unanswered counts, explanations and quiz retakes
- Three full question-bank PDFs generated from the existing bank during build
- Responsive design for mobile and desktop
- Fully static export; no API server, database, or runtime credentials

## Quiz Categories

| Category | Included programmes |
|---|---|
| Common Placement Quiz | All programmes |
| Technical Quiz | AICS, CSDA and MTech |
| Management Quiz | BBA and MBA |

### Supported programmes

- **AICS:** BS in Artificial Intelligence & Cyber Security
- **CSDA:** BS in Computer Science & Data Analytics
- **MTech:** Master of Technology
- **BBA:** Bachelor of Business Administration
- **MBA:** Master of Business Administration

The Common category is shared across these programmes. There are 43 modules and 440 questions in the supplied bank. Question data is maintained in `src/data/questions/`.

## Technology

- Next.js 16 App Router, statically exported
- React 19 and TypeScript
- Tailwind CSS 4 and the existing shared UI components
- `pdf-lib` and `@pdf-lib/fontkit` for build-time PDF generation
- Node.js, npm and GitHub Actions for builds and deployment

## Client-side quiz and PDFs

The quiz reads local TypeScript question-bank modules directly in the browser bundle. Question order and answer options are shuffled locally, and scoring/review are computed in the browser. The static site does not use Prisma, a database, API routes or external backend services.

The existing PDF layout and bundled Inter fonts are used by `scripts/generate-pdfs.ts` to create:

- `public/downloads/Career-Catalyst-Common-Placement-Question-Bank.pdf`
- `public/downloads/Career-Catalyst-Technical-Placement-Question-Bank.pdf`
- `public/downloads/Career-Catalyst-Management-Placement-Question-Bank.pdf`

The homepage download buttons point directly to those static files.

## Project structure

```text
.
├── .github/workflows/deploy.yml  # Build and deploy to GitHub Pages
├── public/                       # Site assets and generated PDF downloads
├── scripts/generate-pdfs.ts      # Generates the three category PDFs
├── src/
│   ├── app/                      # Next.js page, layout and global styles
│   ├── components/quiz/          # Existing quiz and result views
│   ├── components/ui/            # Shared UI components
│   ├── data/questions/           # All programmes, modules and question data
│   └── lib/
│       ├── pdf/                  # Existing PDF layout and Inter fonts
│       ├── static-download.ts    # Repository-relative PDF links
│       └── static-quiz.ts        # Local metadata, quiz and scoring functions
├── next.config.ts                # Static export and repository base path
├── package.json
└── README.md
```

## Requirements and local installation

- Node.js 22 (used by the GitHub Actions workflow)
- npm

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build the static website

The build command first generates the three PDFs, then produces Next.js static output in `out/`.

```bash
npm run build
```

For a local build that mirrors this repository's GitHub Pages project path, use PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/Placement-Preparation-Website"
npm run build
```

The deployed GitHub Actions build sets the base path automatically from the repository name. No application environment variables are required.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatch. It installs npm dependencies, generates the PDFs, builds the static export, uploads `out/`, and deploys with the official GitHub Pages Actions.

Repository: [https://github.com/dheeraj-code77/Placement-Preparation-Website](https://github.com/dheeraj-code77/Placement-Preparation-Website)

Live site: [https://dheeraj-code77.github.io/Placement-Preparation-Website/](https://dheeraj-code77.github.io/Placement-Preparation-Website/)

To enable deployment, open **Repository Settings → Pages**, then set **Build and deployment → Source** to **GitHub Actions**. The workflow needs repository **Actions** to be enabled.

## Maintenance

- Add or update questions in the matching files under `src/data/questions/`.
- Keep question modules/programmes in `src/data/questions/programmes.ts`.
- Run `npm run build` after question changes; all three PDFs are regenerated from the same source bank.
- Run `npm run validate:bank` to check question counts, answer options, explanations and difficulty distribution.
- Keep quiz scoring and review behavior in `src/lib/static-quiz.ts`.
- Do not commit environment secrets, `node_modules`, or generated build output.

## Credits

For Career Catalyst, Disha Placement Cell, Student Technical Council, IIT Patna. Existing project branding, visual design, question bank, explanations and PDF styling are retained.
