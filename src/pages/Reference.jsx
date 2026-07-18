import { useState } from "react";
import { Search } from "lucide-react";
import { TOPICS } from "../data/formulas";
import CircuitDivider from "../components/CircuitDivider";

export default function Reference() {
  const [query, setQuery] = useState("");
  const filtered = TOPICS.filter((t) =>
    (t.name + t.note).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto p-5 md:p-8">
      <h1 className="font-[var(--font-display)] text-2xl font-semibold">Reference Sheet</h1>
      <p className="text-sm text-[var(--color-muted)] mt-1">
        Core formulas every EE student reaches for constantly. Works even without the AI.
      </p>
      <CircuitDivider label="formulas" />

      <div
        className="flex items-center gap-2 px-3 py-2 rounded-md border mb-5"
        style={{ borderColor: "var(--color-line)", background: "var(--color-surface)" }}
      >
        <Search size={15} className="text-[var(--color-muted)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search formulas (e.g. capacitor, Kirchhoff)"
          className="bg-transparent outline-none text-sm flex-1"
        />
      </div>

      <div className="grid gap-3">
        {filtered.map((t) => (
          <div
            key={t.name}
            className="p-4 rounded-lg border"
            style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
          >
            <p className="text-sm font-medium mb-1">{t.name}</p>
            <p className="font-[var(--font-mono)] text-[var(--color-blue)] text-sm mb-1">
              {t.formula}
            </p>
            <p className="text-xs text-[var(--color-muted)]">{t.note}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">No matching formulas.</p>
        )}
      </div>
    </div>
  );
}
