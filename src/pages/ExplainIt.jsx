import { useState, useRef, useEffect } from "react";
import { Send, BookmarkPlus, Loader2 } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { explainConcept } from "../lib/gemini";
import { useAuth } from "../context/AuthContext";
import CircuitDivider from "../components/CircuitDivider";

const STARTERS = [
  "Explain why capacitors block DC but pass AC",
  "What does Thevenin's theorem actually mean?",
  "I'm stuck on this: a 12V source, R1=4Ω, R2=8Ω in series...",
];

export default function ExplainIt() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [savedIndex, setSavedIndex] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    setError("");
    setInput("");
    const nextHistory = [...messages, { role: "user", text: content }];
    setMessages(nextHistory);
    setLoading(true);
    try {
      const reply = await explainConcept(nextHistory);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (e) {
      setError(e.message || "Something went wrong talking to the tutor.");
    } finally {
      setLoading(false);
    }
  }

  async function saveToLibrary(idx) {
    if (!user || user.isAnonymous) {
      setError("Sign in with Google to save explanations to your library.");
      return;
    }
    const question = [...messages].slice(0, idx).reverse().find((m) => m.role === "user");
    const answer = messages[idx];
    try {
      await addDoc(collection(db, "users", user.uid, "library"), {
        question: question?.text || "",
        answer: answer.text,
        createdAt: serverTimestamp(),
      });
      setSavedIndex(idx);
    } catch (e) {
      setError("Could not save right now: " + e.message);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-5 md:p-8 flex flex-col min-h-screen">
      <header>
        <h1 className="font-[var(--font-display)] text-2xl font-semibold">Explain It</h1>
        <p className="text-sm text-[var(--color-muted)] mt-1">
          Paste a confusing paragraph, a circuit problem, or just ask a question.
          Ask a follow-up any time — it remembers the conversation.
        </p>
      </header>
      <CircuitDivider label="tutor" />

      {messages.length === 0 && (
        <div className="grid gap-2 mb-4">
          {STARTERS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-left text-sm px-4 py-3 rounded-lg border hover:border-[var(--color-blue)] transition-colors"
              style={{ borderColor: "var(--color-line)", background: "var(--color-surface)" }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col gap-4 mb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] px-4 py-3 rounded-lg text-sm whitespace-pre-wrap ${
                m.role === "user" ? "" : "border"
              }`}
              style={
                m.role === "user"
                  ? { background: "var(--color-blue)", color: "#0a0e13" }
                  : { background: "var(--color-surface)", borderColor: "var(--color-line)" }
              }
            >
              {m.text}
              {m.role === "assistant" && (
                <div className="mt-2 pt-2 border-t" style={{ borderColor: "var(--color-line)" }}>
                  <button
                    onClick={() => saveToLibrary(i)}
                    className="flex items-center gap-1.5 text-xs text-[var(--color-gold)] hover:opacity-80"
                  >
                    <BookmarkPlus size={13} />
                    {savedIndex === i ? "Saved to library" : "Save to library"}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Loader2 size={14} className="animate-spin" /> Tutor is thinking...
          </div>
        )}
        {error && (
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="sticky bottom-4 flex gap-2 p-2 rounded-lg border"
        style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={1}
          placeholder="Ask about a concept, or paste a problem..."
          className="flex-1 bg-transparent outline-none text-sm resize-none py-2 px-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-3 rounded-md flex items-center justify-center disabled:opacity-50"
          style={{ background: "var(--color-blue)", color: "#0a0e13" }}
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
