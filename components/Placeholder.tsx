// Server component — no hooks, no browser APIs, purely presentational.
interface PlaceholderProps {
  title: string;
  tag: string;
}

export default function Placeholder({ title, tag }: PlaceholderProps) {
  return (
    <div style={{
      width: "100%", height: "100%", position: "relative",
      background: "var(--bg-2)", display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
        backgroundSize: "32px 32px", opacity: 0.6,
      }} />
      <div style={{ position: "relative", textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent)", textTransform: "uppercase" }}>{tag}</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30, letterSpacing: "-0.02em", marginTop: 6, color: "var(--text)" }}>{title}</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-3)", marginTop: 8 }}>cover · pending upload</div>
      </div>
    </div>
  );
}
