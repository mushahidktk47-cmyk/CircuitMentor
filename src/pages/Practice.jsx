import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { generatePracticeQuestion, checkPracticeAnswer } from "../lib/gemini";
import CircuitDivider from "../components/CircuitDivider";
import { TOPICS } from "../data/formulas";

export default function Practice() {
  const [topic, setTopic] = useState(TOPICS[0].name);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loadingQ, setLoadingQ] = useState(false);
  const [loadingF, setLoadingF] = useState(false);
  const [error, setError] = useState("");

  async function getQuestion() {
    setLoadingQ(true);
    setError("");
    setQuestion("");
    setFeedback("");
    setAnswer("");
    try {
      const q = await generatePracticeQuestion(topic);
      setQuestion(q);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingQ(false);
    }
  }

  async function submitAnswer() {
    if (!answer.trim()) return;
    setLoadingF(true);
    setError("");
    try {
      const f = await checkPracticeAnswer(question, answer);
      setFeedback(f);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingF(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-6 md:p-8">
      <h1 className="font-[var(--font-display)] text-2xl font-semibold">Practice Me</h1>
      <p className="text-sm text-[var(--color-muted)] mt-1">
        Pick a topic, get one question, and check your own answer before moving on.
      </p>
      <CircuitDivider label="practice" />

      <div className="flex flex-wrap gap-2.5 mb-7">
        {TOPICS.map((t) => (
          <button
            key={t.name}
            onClick={() => setTopic(t.name)}
            className={`text-sm px-3.5 py-2 rounded-full border transition-colors ${
              topic === t.name ? "text-[var(--color-blue)]" : "text-[var(--color-muted)]"
            }`}
            style={{
              borderColor: topic === t.name ? "var(--color-blue)" : "var(--color-line)",
            }}
          >
            {t.name}
          </button>
        ))}
      </div>

      <button
        onClick={getQuestion}
        disabled={loadingQ}
        className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium mb-7 disabled:opacity-50"
        style={{ background: "var(--color-blue)", color: "#0a0e13" }}
      >
        {loadingQ ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />}
        {question ? "New question" : "Get a question"}
      </button>

      {error && <p className="text-sm text-[var(--color-danger)] mb-4">{error}</p>}

      {question && (
        <div
          className="p-5 rounded-lg border mb-5"
          style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
        >
          <p className="font-mono text-[10px] tracking-widest text-[var(--color-gold)] mb-2.5">
            QUESTION
          </p>
          <p className="text-sm whitespace-pre-wrap leading-relaxed">{question}</p>
        </div>
      )}

      {question && (
        <div className="mb-5">
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows={3}
            className="w-full p-3 rounded-lg border text-sm outline-none resize-none"
            style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
          />
          <button
            onClick={submitAnswer}
            disabled={loadingF}
            className="mt-3 px-4 py-2.5 rounded-md text-sm font-medium border disabled:opacity-50"
            style={{ borderColor: "var(--color-line)" }}
          >
            {loadingF ? "Checking..." : "Check my answer"}
          </button>
        </div>
      )}

      {feedback && (
        <div
          className="p-5 rounded-lg border whitespace-pre-wrap text-sm leading-relaxed"
          style={{ background: "var(--color-surface-2)", borderColor: "var(--color-blue-dim)" }}
        >
          {feedback}
        </div>
      )}
    </div>
  );
}
