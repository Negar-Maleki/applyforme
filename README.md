# ApplyForMe

AI-assisted job application platform that helps you analyse job postings, score your CV against requirements, and generate tailored cover letters and application answers.

> **Work in progress** — Phase 1 is functional. Phases 2 and 3 are planned (see roadmap below).

## Features (Phase 1)

- **CV Upload** — drag-and-drop CV upload with file validation
- **Job Analysis** — paste a job posting and get a structured breakdown (skills, responsibilities, seniority, tech stack)
- **Match Scoring** — AI compares your profile against the job and returns an honest fit score with strengths and gaps
- **Application Workspace** — generates a tailored cover letter and answers to application screening questions

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [OpenRouter](https://openrouter.ai/) — AI API gateway

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/ApplyForMe.git
cd ApplyForMe
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and add your [OpenRouter API key](https://openrouter.ai/keys):

```
OPENROUTER_API_KEY=your_key_here
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Roadmap

| Phase | Status | Features |
|---|---|---|
| Phase 1 | ✅ In progress | CV upload, job analysis, match scoring, application generation |
| Phase 2 | Planned | Extract candidate profile from uploaded CV via AI |
| Phase 3 | Planned | Browser automation, agent-based form filling |
