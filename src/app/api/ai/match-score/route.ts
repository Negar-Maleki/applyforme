import { NextRequest, NextResponse } from "next/server";
import { chatComplete, parseJSON } from "@/lib/openrouter";

export async function POST(req: NextRequest) {
  try {
    const { candidateProfile, jobProfile } = await req.json();

    const raw = await chatComplete({
      messages: [
        {
          role: "system",
          content: `You are a recruitment match analysis assistant. Compare candidate profiles against job requirements objectively.
Return ONLY valid JSON — no markdown, no explanation, no code fences.
Scores must be integers 0-100. Be honest about gaps.`,
        },
        {
          role: "user",
          content: `Compare this candidate against the job requirements and return a JSON object:
{
  "overall_score": integer 0-100,
  "skills_score": integer 0-100,
  "experience_score": integer 0-100,
  "strengths": ["3-5 specific strengths relevant to this role"],
  "gaps": ["2-4 specific gaps or missing requirements"],
  "recommendation": "1-2 sentence honest assessment",
  "fit_label": "Strong Fit | Good Fit | Partial Fit | Weak Fit"
}

Candidate Profile:
${JSON.stringify(candidateProfile, null, 2)}

Job Requirements:
${JSON.stringify(jobProfile, null, 2)}`,
        },
      ],
      temperature: 0.2,
    });

    const matchScore = parseJSON(raw);
    return NextResponse.json({ matchScore });
  } catch (err) {
    console.error("match-score error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Scoring failed" },
      { status: 500 }
    );
  }
}
