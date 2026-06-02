"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { JobProfile, MatchScore, GeneratedApplication } from "@/types";

interface DraftData {
  jobProfile: JobProfile;
  matchScore: MatchScore;
  application: GeneratedApplication;
  candidate: { name: string };
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-white px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
      {copied ? <><span>✓</span>Copied!</> : <><span>⧉</span>Copy</>}
    </button>
  );
}

export default function ApplicationWorkspace() {
  const router = useRouter();
  const [draft, setDraft] = useState<DraftData | null>(null);
  const [editedLetter, setEditedLetter] = useState("");
  const [editedAnswers, setEditedAnswers] = useState<{ question: string; answer: string }[]>([]);
  const [activeTab, setActiveTab] = useState<"cover" | "answers" | "summary">("cover");

  useEffect(() => {
    const raw = sessionStorage.getItem("applyforme_draft");
    if (!raw) return;
    const data: DraftData = JSON.parse(raw);
    setDraft(data);
    setEditedLetter(data.application.cover_letter);
    setEditedAnswers(data.application.application_answers ?? []);
  }, []);

  if (!draft) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-3xl"
          style={{ background: "#f0eeff" }}>📝</div>
        <h2 className="text-lg font-semibold text-gray-900">No application yet</h2>
        <p className="text-sm text-gray-400 max-w-sm">
          Go to Analyse Job, paste a job description, and hit Generate Application.
        </p>
        <button onClick={() => router.push("/dashboard/jobs")} className="btn-primary mt-2">
          Analyse a Job →
        </button>
      </div>
    );
  }

  const { jobProfile, matchScore, application } = draft;
  const scoreColor = matchScore.overall_score >= 70 ? "#10b981" : matchScore.overall_score >= 45 ? "#f59e0b" : "#ef4444";

  function exportAsTxt() {
    const lines: string[] = [
      `APPLICATION FOR: ${jobProfile.role_title}`,
      jobProfile.company ? `COMPANY: ${jobProfile.company}` : "",
      "",
      "=== COVER LETTER ===",
      "",
      editedLetter,
      "",
    ];
    if (editedAnswers.length > 0) {
      lines.push("=== APPLICATION ANSWERS ===", "");
      editedAnswers.forEach(({ question, answer }, i) => {
        lines.push(`Q${i + 1}: ${question}`, `A: ${answer}`, "");
      });
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ApplyForMe_${jobProfile.role_title.replace(/\s+/g, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 truncate">{jobProfile.role_title}</h2>
          <div className="flex items-center gap-2 mt-1">
            {jobProfile.company && <span className="text-sm text-gray-500">{jobProfile.company}</span>}
            <span className="text-gray-300">·</span>
            <span className="text-sm text-gray-500">{jobProfile.location}</span>
            {jobProfile.salary && (
              <><span className="text-gray-300">·</span>
              <span className="text-sm font-medium text-emerald-600">{jobProfile.salary}</span></>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold"
            style={{ background: `${scoreColor}20`, color: scoreColor }}>
            {matchScore.overall_score}/100 · {matchScore.fit_label}
          </span>
          <button onClick={exportAsTxt} className="btn-secondary text-sm">
            ↓ Export .txt
          </button>
          <button onClick={() => router.push("/dashboard/jobs")} className="btn-primary text-sm">
            ✨ New Analysis
          </button>
        </div>
      </div>

      {/* Selling points */}
      {application.key_selling_points?.length > 0 && (
        <div className="card p-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">AI Selling Points for This Role</p>
          <div className="flex flex-wrap gap-2">
            {application.key_selling_points.map((pt, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm text-white font-medium"
                style={{ background: "linear-gradient(135deg, #0B0B1E 0%, #1E1E4A 100%)" }}>
                <span style={{ color: "#8B6DFF" }}>★</span> {pt}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl border border-surface-border bg-white w-fit">
        {(["cover", "answers", "summary"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              background: activeTab === tab ? "#0B0B1E" : "transparent",
              color: activeTab === tab ? "#fff" : "#6b7280",
            }}>
            {tab === "cover" ? "📄 Cover Letter" : tab === "answers" ? "💬 Answers" : "📊 Summary"}
          </button>
        ))}
      </div>

      {/* Cover Letter tab */}
      {activeTab === "cover" && (
        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-700">Cover Letter — edit as needed</p>
            <CopyButton text={editedLetter} />
          </div>
          <textarea
            value={editedLetter}
            onChange={e => setEditedLetter(e.target.value)}
            rows={20}
            className="w-full rounded-xl border border-surface-border bg-surface p-4 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition-all leading-relaxed"
            style={{ fontFamily: "inherit" }}
          />
          <p className="text-xs text-gray-400">✏️ This is fully editable. The AI based it strictly on your real experience — nothing was invented.</p>
        </div>
      )}

      {/* Answers tab */}
      {activeTab === "answers" && (
        <div className="space-y-4">
          {editedAnswers.length === 0 ? (
            <div className="card p-6 text-center text-sm text-gray-400">
              No screening questions were found in this job posting.
            </div>
          ) : (
            editedAnswers.map((qa, i) => (
              <div key={i} className="card p-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: "#7c5cfd" }}>{i + 1}</span>
                    <p className="text-sm font-semibold text-gray-800">{qa.question}</p>
                  </div>
                  <CopyButton text={qa.answer} />
                </div>
                <textarea
                  value={qa.answer}
                  onChange={e => {
                    const updated = [...editedAnswers];
                    updated[i] = { ...updated[i], answer: e.target.value };
                    setEditedAnswers(updated);
                  }}
                  rows={3}
                  className="w-full rounded-xl border border-surface-border bg-surface p-3 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-brand-400 transition-all"
                  style={{ fontFamily: "inherit" }}
                />
              </div>
            ))
          )}
        </div>
      )}

      {/* Summary tab */}
      {activeTab === "summary" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Match Breakdown</p>
            {[
              { label: "Overall", score: matchScore.overall_score },
              { label: "Skills",  score: matchScore.skills_score },
              { label: "Experience", score: matchScore.experience_score },
            ].map(({ label, score }) => {
              const c = score >= 70 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444";
              return (
                <div key={label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm text-gray-600">{label}</span>
                    <span className="text-sm font-semibold" style={{ color: c }}>{score}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${score}%`, background: c, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              );
            })}
            <p className="text-xs text-gray-400 italic">"{matchScore.recommendation}"</p>
          </div>

          <div className="card p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Strengths</p>
              <ul className="space-y-2">
                {matchScore.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Gaps</p>
              <ul className="space-y-2">
                {matchScore.gaps.map((g, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-[10px] font-bold">!</span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
