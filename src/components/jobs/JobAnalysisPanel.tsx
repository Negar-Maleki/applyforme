"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { JobProfile, MatchScore } from "@/types";
import { MOCK_CANDIDATE } from "@/lib/candidateProfile";

const SAMPLE_JOB = `We are seeking a skilled Frontend Developer with hands-on experience in Shopify development and modern JavaScript frameworks. The ideal candidate should be comfortable working with Liquid templating as well as React/Next.js ecosystems to deliver pixel-perfect, responsive, and high-performance user interfaces.

Key Responsibilities
- Develop and customize Shopify themes and stores using Liquid, HTML, CSS, and JavaScript.
- Build modern, responsive web applications using React.js, Next.js, and vanilla JavaScript.
- Integrate frontend applications with RESTful APIs and backend services.
- Ensure high code quality, performance, and cross-browser compatibility.
- Collaborate with designers and backend developers to implement UI/UX designs accurately.
- Optimize applications for speed and scalability.
- Troubleshoot and debug frontend issues efficiently.

Requirements
- 1+ year of experience in frontend development.
- Strong proficiency in JavaScript (JS), React.js, and Next.js.
- Good experience with Shopify development (Liquid templating, theme customization, and Shopify APIs).
- Solid understanding of responsive design, HTML5, and CSS3.
- Experience working with RESTful architecture.

Preferred Skills
- Hands-on experience with Redux, Context API, and React Router.
- Familiarity with Shopify Hydrogen or headless commerce.
- Knowledge of version control (Git).
- Ability to write clean, maintainable, and well-documented code.

What We Offer
- Fixed monthly salary of $15,000.
- 1-year contract with potential for extension.
- Flexible remote work environment.

Pay: $15,000.00 per month

Application Question(s):
- What is your current salary?
- Do you have 6 months of experience?
- Are you comfortable with $15,000/- per month salary?
- Do you have a good quality laptop as this is a remote job?
- Do you have experience in Shopify?

Work Location: Remote`;

type Step = "input" | "analyzing" | "results";

function FitBadge({ label }: { label: string }) {
  const cfg: Record<string, { bg: string; text: string }> = {
    "Strong Fit": { bg: "#d1fae5", text: "#065f46" },
    "Good Fit": { bg: "#dbeafe", text: "#1e40af" },
    "Partial Fit": { bg: "#fef3c7", text: "#92400e" },
    "Weak Fit": { bg: "#fee2e2", text: "#991b1b" },
  };
  const c = cfg[label] ?? { bg: "#f3f4f6", text: "#374151" };
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: c.bg, color: c.text }}
    >
      {label}
    </span>
  );
}

function ScoreBar({ score, label }: { score: number; label: string }) {
  const color = score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444";
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{score}%</span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function JobAnalysisPanel() {
  const router = useRouter();
  const [description, setDescription] = useState(SAMPLE_JOB);
  const [step, setStep] = useState<Step>("input");
  const [error, setError] = useState<string | null>(null);
  const [jobProfile, setJobProfile] = useState<JobProfile | null>(null);
  const [matchScore, setMatchScore] = useState<MatchScore | null>(null);
  const [generatingApp, setGeneratingApp] = useState(false);

  async function handleAnalyse() {
    setError(null);
    setStep("analyzing");

    try {
      // Step 1: Analyze job
      const jobRes = await fetch("/api/ai/analyze-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      const jobData = await jobRes.json();
      if (!jobRes.ok) throw new Error(jobData.error ?? "Job analysis failed");
      const job: JobProfile = jobData.jobProfile;
      setJobProfile(job);

      // Step 2: Match score
      const matchRes = await fetch("/api/ai/match-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateProfile: MOCK_CANDIDATE,
          jobProfile: job,
        }),
      });
      const matchData = await matchRes.json();
      if (!matchRes.ok)
        throw new Error(matchData.error ?? "Match scoring failed");
      setMatchScore(matchData.matchScore);

      setStep("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStep("input");
    }
  }

  async function handleGenerateApplication() {
    if (!jobProfile || !matchScore) return;
    setGeneratingApp(true);
    try {
      const res = await fetch("/api/ai/generate-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateProfile: MOCK_CANDIDATE,
          jobProfile,
          matchScore,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed");

      // Store in sessionStorage and navigate
      sessionStorage.setItem(
        "applyforme_draft",
        JSON.stringify({
          jobProfile,
          matchScore,
          application: data.application,
          candidate: MOCK_CANDIDATE,
        }),
      );
      router.push("/dashboard/applications");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setGeneratingApp(false);
    }
  }

  // ── Analyzing state ──────────────────────────────────────────────────────
  if (step === "analyzing") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-4 border-brand-100 border-t-brand-600 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg">✨</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-base font-semibold text-gray-900">
            Analysing job description…
          </p>
          <p className="text-sm text-gray-400 mt-1">
            AI is extracting requirements and scoring your fit
          </p>
        </div>
      </div>
    );
  }

  // ── Results state ────────────────────────────────────────────────────────
  if (step === "results" && jobProfile && matchScore) {
    const scoreColor =
      matchScore.overall_score >= 70
        ? "#10b981"
        : matchScore.overall_score >= 45
          ? "#f59e0b"
          : "#ef4444";

    return (
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep("input")}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Analyse another job
          </button>
          <button
            onClick={handleGenerateApplication}
            disabled={generatingApp}
            className="btn-primary"
          >
            {generatingApp ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <span>✨</span> Generate Application
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ── Match Score ─────────────────────────────────────────────── */}
          <div className="card p-6 flex flex-col items-center gap-5">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Match Score
              </p>
              {/* Big score circle */}
              <div className="relative inline-flex items-center justify-center">
                <svg
                  width={120}
                  height={120}
                  viewBox="0 0 120 120"
                  className="-rotate-90"
                >
                  <circle
                    cx={60}
                    cy={60}
                    r={50}
                    fill="none"
                    stroke="#EAEAF4"
                    strokeWidth={10}
                  />
                  <circle
                    cx={60}
                    cy={60}
                    r={50}
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth={10}
                    strokeDasharray={`${(matchScore.overall_score / 100) * 314} ${314 - (matchScore.overall_score / 100) * 314}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dasharray 0.8s ease" }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-bold text-gray-900">
                    {matchScore.overall_score}
                  </span>
                  <span className="text-[10px] text-gray-400">/100</span>
                </div>
              </div>
              <div className="mt-3">
                <FitBadge label={matchScore.fit_label} />
              </div>
            </div>

            <div className="w-full space-y-3">
              <ScoreBar score={matchScore.skills_score} label="Skills" />
              <ScoreBar
                score={matchScore.experience_score}
                label="Experience"
              />
            </div>

            <p className="text-xs text-gray-500 text-center italic leading-relaxed">
              "{matchScore.recommendation}"
            </p>
          </div>

          {/* ── Job Profile ──────────────────────────────────────────────── */}
          <div className="card p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Role
              </p>
              <h2 className="text-lg font-bold text-gray-900">
                {jobProfile.role_title}
              </h2>
              {jobProfile.company && (
                <p className="text-sm text-gray-500">{jobProfile.company}</p>
              )}
              <div className="flex flex-wrap gap-2 mt-2">
                <Pill>{jobProfile.location}</Pill>
                <Pill>{jobProfile.employment_type}</Pill>
                <Pill>{jobProfile.seniority_level}</Pill>
                {jobProfile.salary && (
                  <Pill variant="green">{jobProfile.salary}</Pill>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Summary
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {jobProfile.summary}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {jobProfile.tech_stack.map((t) => (
                  <SkillTag key={t} name={t} />
                ))}
              </div>
            </div>
          </div>

          {/* ── Strengths & Gaps ─────────────────────────────────────────── */}
          <div className="card p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Your Strengths
              </p>
              <ul className="space-y-2">
                {matchScore.strengths.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">
                      ✓
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Gaps to Address
              </p>
              <ul className="space-y-2">
                {matchScore.gaps.map((g, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold">
                      !
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Requirements & Questions ───────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Required Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {jobProfile.required_skills.map((s) => {
                const has = MOCK_CANDIDATE.skills.some(
                  (cs) =>
                    cs.toLowerCase().includes(s.toLowerCase()) ||
                    s.toLowerCase().includes(cs.toLowerCase()),
                );
                return <SkillTag key={s} name={s} matched={has} />;
              })}
            </div>
            {jobProfile.nice_to_have.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                  Nice to Have
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {jobProfile.nice_to_have.map((s) => (
                    <SkillTag key={s} name={s} variant="muted" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {jobProfile.application_questions.length > 0 && (
            <div className="card p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                Application Questions
              </p>
              <ul className="space-y-2">
                {jobProfile.application_questions.map((q, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="shrink-0 font-bold text-gray-300">
                      {i + 1}.
                    </span>
                    {q}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-gray-400">
                AI will answer these when you generate the application.
              </p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div
          className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, #0B0B1E 0%, #1E1E4A 100%)",
          }}
        >
          <div>
            <p className="text-base font-semibold text-white">
              Ready to apply?
            </p>
            <p className="text-sm mt-0.5" style={{ color: "#A0A0C0" }}>
              AI will write your cover letter and answer every screening
              question.
            </p>
          </div>
          <button
            onClick={handleGenerateApplication}
            disabled={generatingApp}
            className="shrink-0 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all"
            style={{
              background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)",
            }}
          >
            {generatingApp ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <span>✨</span> Generate Application
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  // ── Input state (default) ────────────────────────────────────────────────
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Candidate context card */}
      <div className="card p-4 flex items-center gap-4">
        <div
          className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{
            background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)",
          }}
        >
          N
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900">
            {MOCK_CANDIDATE.name} — {MOCK_CANDIDATE.title}
          </p>
          <p className="text-xs text-gray-400 truncate">
            {MOCK_CANDIDATE.skills.slice(0, 5).join(" · ")}
          </p>
        </div>
        <span
          className="shrink-0 text-xs rounded-full px-2.5 py-1 font-medium"
          style={{ background: "#f0eeff", color: "#6b3ff5" }}
        >
          Active CV
        </span>
      </div>

      {/* Textarea card */}
      <div className="card p-6 space-y-4">
        <div>
          <h2 className="text-[15px] font-semibold text-gray-900">
            Paste job description
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            Copy the full posting — AI extracts requirements, scores your fit,
            and generates your application.
          </p>
        </div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={16}
          placeholder="Paste the job description here…"
          className="w-full rounded-xl border border-surface-border bg-surface p-4 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all"
          style={{ fontFamily: "inherit" }}
        />

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          onClick={handleAnalyse}
          disabled={!description.trim()}
          className="btn-primary w-full py-3"
        >
          <span>✨</span> Analyse Job &amp; Score My Fit
        </button>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            step: "1",
            title: "AI extracts",
            desc: "Requirements, tech stack, screening questions",
          },
          {
            step: "2",
            title: "Scores your fit",
            desc: "Matches your skills and experience against the role",
          },
          {
            step: "3",
            title: "Generates application",
            desc: "Cover letter + answers to every screening question",
          },
        ].map((item) => (
          <div key={item.step} className="card p-4 text-center">
            <div
              className="h-8 w-8 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #7c5cfd 0%, #a88bff 100%)",
              }}
            >
              {item.step}
            </div>
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pill({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "green";
}) {
  const cls =
    variant === "green"
      ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
      : "bg-gray-100 text-gray-600 border border-gray-200";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {children}
    </span>
  );
}

function SkillTag({
  name,
  matched,
  variant = "default",
}: {
  name: string;
  matched?: boolean;
  variant?: "default" | "muted";
}) {
  if (matched === true) {
    return (
      <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
        <span className="text-[10px]">✓</span>
        {name}
      </span>
    );
  }
  if (matched === false) {
    return (
      <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium bg-red-50 text-red-600 border border-red-100">
        {name}
      </span>
    );
  }
  if (variant === "muted") {
    return (
      <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium bg-gray-50 text-gray-500 border border-gray-200">
        {name}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium bg-brand-50 text-brand-700 border border-brand-100">
      {name}
    </span>
  );
}
