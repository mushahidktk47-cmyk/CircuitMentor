// The signature visual element: a schematic trace with glowing solder
// points, used as a section divider throughout the app instead of a
// plain <hr>. It echoes the EE Basics brand (circuits, neon blue/gold).
export default function CircuitDivider({ label }) {
  return (
    <div className="flex items-center gap-3 my-6 select-none" aria-hidden={!label}>
      <svg width="28" height="16" viewBox="0 0 28 16" className="shrink-0">
        <circle cx="4" cy="8" r="3" fill="var(--color-gold)" className="node-pulse" />
        <line x1="7" y1="8" x2="28" y2="8" stroke="var(--color-line)" strokeWidth="2" />
      </svg>
      {label && (
        <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-muted)]">
          {label}
        </span>
      )}
      <div className="flex-1 h-px" style={{ background: "var(--color-line)" }} />
      <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
        <circle cx="8" cy="8" r="3" fill="var(--color-blue)" className="node-pulse" />
      </svg>
    </div>
  );
}
