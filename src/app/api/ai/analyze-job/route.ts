import { NextRequest, NextResponse } from "next/server";
import { chatComplete, parseJSON } from "@/lib/openrouter";

export async function POST(req: NextRequest) {
  try {
    const { description } = await req.json();
    if (!description?.trim()) {
      return NextResponse.json({ error: "Job description is required" }, { status: 400 });
    }

    const raw = await chatComplete({
      messages: [
        {
          role: "system",
          content: `You are a job analysis assistant. Extract structured information from job postings.
Return ONLY valid JSON — no markdown, no explanation, no code fences.
Always follow the exact schema provided.`,
        },
        {
          role: "user",
          content: `Analyze this job posting and return a JSON object with this exact structure:
{
  "role_title": "string",
  "company": "string or null",
  "location": "string",
  "employment_type": "string",
  "salary": "string or null",
  "summary": "2-3 sentence summary of the role",
  "required_skills": ["array of required technical skills"],
  "nice_to_have": ["array of preferred/bonus skills"],
  "responsibilities": ["top 5 key responsibilities"],
  "application_questions": ["array of application screening questions if any"],
  "seniority_level": "Junior | Mid | Senior | Lead",
  "tech_stack": ["primary technologies mentioned"]
}

Job posting:
${description}`,
        },
      ],
    });

    const jobProfile = parseJSON(raw);
    return NextResponse.json({ jobProfile });
  } catch (err) {
    console.error("analyze-job error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Analysis failed" },
      { status: 500 }
    );
  }
}
