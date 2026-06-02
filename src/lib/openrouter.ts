// OpenRouter client using native fetch — no external dependency needed

const BASE_URL = "https://openrouter.ai/api/v1";
const MODEL = "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free";

interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

interface ChatOptions {
  messages: Message[];
  temperature?: number;
}

export async function chatComplete(opts: ChatOptions): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY environment variable is not set");
  }
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://applyforme.app",
      "X-Title": "ApplyForMe",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: opts.messages,
      temperature: opts.temperature ?? 0.3,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenRouter error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

// Parse JSON from AI response — strips markdown code fences if present
export function parseJSON<T>(raw: string): T {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as T;
}
