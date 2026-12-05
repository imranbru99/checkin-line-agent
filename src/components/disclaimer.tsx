export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="panel no-print" style={{ marginBottom: compact ? "1rem" : "1.4rem" }}>
      <p className="kicker">A day log</p>
      <p style={{ margin: "0.35rem 0 0" }}>
        Day Word keeps a mood word you choose and an ordinary sentence. It does not diagnose a mood condition, score the
        day, or replace care from a person you trust.
      </p>
    </aside>
  );
}
