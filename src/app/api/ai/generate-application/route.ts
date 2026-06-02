import { NextRequest, NextResponse } from "next/server";
import { chatComplete, parseJSON } from "@/lib/openrouter";

export async function POST(req: NextRequest) {
  try {
    const { candidateProfile, jobProfile, matchScore } = await req.json();

    const raw = await chatComplete({
      messages: [
        {
          role: "system",
          content: `You are an expert job application writer. Write tailored, authentic content based strictly on the candidate's real experience.
Never invent experience or skills the candidate doesn't have.
Return ONLY valid JSON — no markdown, no explanation, no code fences.`,
        },
        {
          role: "user",
          content: `Write a tailored job application for this candidate. Return a JSON object:
{
  "cover_letter": "3-4 paragraph cover letter tailored to the job, based only on real candidate experience",
  "application_answers": [
    {
      "question": "exact question text",
      "answer": "honest, specific answer based on candidate profile"
    }
  ],
  "key_selling_points": ["3 strongest points to emphasize in this application"]
}

Candidate Profile:
${JSON.stringify(candidateProfile, null, 2)}

Job Profile:
${JSON.stringify(jobProfile, null, 2)}

Match Analysis:
${JSON.stringify(matchScore, null, 2)}

Application Questions to answer: ${JSON.stringify(jobProfile.application_questions || [])}`,
        },
      ],
      temperature: 0.5,
    });

    const application = parseJSON(raw);
    return NextResponse.json({ application });
  } catch (err) {
    console.error("generate-application error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Generation failed" },
      { status: 500 }
    );
  }
}
