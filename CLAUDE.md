# ApplyForMe — Developer Notes

## Project
AI-assisted job application platform. **Phase 1 only** (no browser automation, no agents, no Playwright).

## Phase 1 Features
- CV Upload (src/components/cv-upload/)
- Job Analysis (src/components/jobs/JobAnalysisPanel.tsx)
- Match Scoring (via AI)
- Application Workspace (src/components/applications/)

## AI Layer
- Provider: OpenRouter (https://openrouter.ai/api/v1)
- Model: nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free
- Client: native fetch in src/lib/openrouter.ts (no openai package dependency)
- API routes: src/app/api/ai/{analyze-job,match-score,generate-application}/route.ts

## Design
- PiFi-inspired: dark sidebar (#0B0B1E), light content area (#F6F6FB)
- Fonts: Space Grotesk (brand), Inter (body)
- Accent: violet/purple (#7c5cfd)
- Tailwind custom tokens: brand.*, sidebar.*, surface.*

## Candidate Profile
- Currently mocked in src/lib/candidateProfile.ts (Negar Skandari)
- Phase 2: extract from uploaded CV via AI

## Do NOT build
- Browser automation, Playwright, agents, multi-agent systems (Phase 2/3 only)

## Stack
Next.js 14, React 18, TypeScript, Tailwind CSS 3
