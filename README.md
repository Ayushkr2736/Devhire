# DevHire – Job Tracker + Resume Analyzer

DevHire is a lightweight productivity tool for job seekers and recruiting professionals. It combines a job application tracker with a resume analyzer to help you manage applications, evaluate resumes against job descriptions, and gain simple analytics on your pipeline.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Recharts (charts)
- uuid (IDs)

## Features

- Track job applications (CRUD): company, role, status, source, applied date, notes, and links
- Save and manage multiple resumes; parse basic skills, experience and projects
- Resume Analyzer: keyword matching and simple ATS-style scoring against job descriptions
- Analytics dashboard: visual summaries by status and source
- Import / Export jobs (JSON), persist data to localStorage (SSR-safe helpers)
- Dark mode support and responsive UI with mobile-friendly cards

## Getting started (local development)

### Prerequisites

- Node.js 16+ and npm



1. Clone the repo and change into the project directory:

```bash
git clone <repo-url>
cd devhire
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

To build for production:

```bash
npm run build
npm run start
```

## Screenshots

- Dashboard overview (placeholder): `public/screenshots/dashboard.png`
- Applications list (placeholder): `public/screenshots/applications.png`
- Resume analyzer (placeholder): `public/screenshots/resume.png`
- Analytics charts (placeholder): `public/screenshots/analytics.png`

Replace the placeholder files in `public/screenshots/` with real screenshots.

## Future improvements

- Server-side persistence (backend API + database) with authentication
- More advanced resume parsing and machine-learning powered suggestions
- Export / import in multiple formats (CSV, PDF) and per-resource backups
- Better accessibility audits and automated tests
- E2E tests and CI pipeline
- User settings persisted to a backend service

## Contributing

Contributions, issues and feature requests are welcome. Please open an issue or a pull request.

---

Built with care — happy job hunting!
