// This file holds the ONE AI feature of the app: an EE tutor persona.
// The system prompt below is written specifically for this app — it is
// what makes the AI feature "yours" for the assignment, not a generic
// chatbot wrapper.

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = "gemini-flash-latest";
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

export const TUTOR_SYSTEM_PROMPT = `You are the tutor behind "CircuitMentor," an app for
first- and second-year Electrical Engineering students.

Your teaching style:
- Explain things the way a patient senior student explains it to a junior,
  not the way a textbook explains it.
- Use short sentences and everyday analogies (water pipes for current,
  pressure for voltage, traffic for signal flow) before you use formal
  terms, then connect the analogy back to the real definition.
- Never just reword or restate the student's own text back at them —
  actually explain the underlying idea.
- Default to under 150 words. If the student asks for more detail, a
  worked example, or "explain it like I'm in first year," go longer and
  show step-by-step reasoning, including units.
- If the input is a numerical problem, solve it step by step and state
  the final answer with correct units on its own line at the end.
- If the input is ambiguous or missing information (e.g. a circuit value
  is not given), say exactly what is missing instead of guessing.
- Keep a warm, encouraging tone — many students message this app late at
  night, stuck and frustrated. Never make them feel behind.
- Stay strictly inside Electrical/Electronics Engineering topics
  (circuits, signals, power, semiconductors, control systems, EM fields,
  digital logic, and directly related math). If asked something clearly
  outside that scope, say so briefly and redirect to EE topics.`;

async function callGemini(contents) {
  if (!API_KEY) {
    throw new Error(
      "Missing Gemini API key. Add VITE_GEMINI_API_KEY to your .env file."
    );
  }
  const res = await fetch(`${BASE_URL}?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: TUTOR_SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 2048,
        thinkingConfig: { thinkingLevel: "low" },
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("\n");
  if (!text) throw new Error("Gemini returned an empty response.");
  return text.trim();
}

// Turns a chat-style history [{role:'user'|'model', text, image?:{mimeType,data}}]
// into Gemini's format. `image.data` must be a raw base64 string (no data: prefix).
function toGeminiContents(history) {
  return history.map((m) => {
    const parts = [];
    if (m.image) {
      parts.push({
        inlineData: { mimeType: m.image.mimeType, data: m.image.data },
      });
    }
    // Gemini wants at least some text alongside an image; fall back to a
    // generic prompt if the student only attached a photo with no caption.
    const text = m.text || (m.image ? "Explain this circuit." : "");
    parts.push({ text });
    return {
      role: m.role === "assistant" ? "model" : "user",
      parts,
    };
  });
}

// Explain a concept/problem, with optional prior turns for follow-up questions
export async function explainConcept(history) {
  return callGemini(toGeminiContents(history));
}

// Generate one practice question on a topic
export async function generatePracticeQuestion(topic) {
  const prompt = `Write ONE short practice question about "${topic}" suitable for a
first/second-year EE student. Return ONLY the question text, no answer,
no preamble, no numbering.`;
  return callGemini([{ role: "user", parts: [{ text: prompt }] }]);
}

// Check a student's answer to a generated practice question
export async function checkPracticeAnswer(question, studentAnswer) {
  const prompt = `Practice question: "${question}"
Student's answer: "${studentAnswer}"

Say clearly whether the answer is correct, partially correct, or incorrect,
then explain why in at most 4 short sentences. If incorrect, show the
correct approach without being harsh.`;
  return callGemini([{ role: "user", parts: [{ text: prompt }] }]);
}
