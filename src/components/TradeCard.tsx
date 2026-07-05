export type TradeRow = { label: string; value: string; accent?: "success" | "danger" };

export default function TradeCard({
  pair,
  rows,
  note,
}: {
  pair: string;
  rows: TradeRow[];
  note?: string;
}) {
  return (
    <div
      style={{
        marginTop: 14,
        borderRadius: 16,
        border: "1px solid rgba(144,97,249,0.28)",
        background: "rgba(144,97,249,0.06)",
        padding: "16px 16px 14px",
      }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "#fff", marginBottom: 10 }}>
        {pair}
      </div>
      {rows.map((r) => (
        <div
          key={r.label}
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            padding: "6px 0",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            color: "var(--dim)",
          }}
        >
          <span>{r.label}</span>
          <b
            style={{
              fontFamily: "var(--font-mono)",
              fontWeight: 500,
              color: r.accent === "success" ? "var(--success)" : r.accent === "danger" ? "var(--danger)" : "#fff",
            }}
          >
            {r.value}
          </b>
        </div>
      ))}
      {note && (
        <div style={{ marginTop: 10, fontSize: 10.5, color: "var(--success)", fontFamily: "var(--font-mono)" }}>
          {note}
        </div>
      )}
    </div>
  );
}
