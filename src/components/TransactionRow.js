import { G, theme } from "../styles/theme";
import { Badge } from "./UI";
export default function TransactionRow({ tx }) {
  const isIncome = tx.amount > 0;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 10px",
        borderRadius: "14px",
        cursor: "pointer",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = G.surfaceHigh)}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {/* Icon */}
      <div
        style={{
          width: 42,
          height: 42,
          background: G.surfaceHigh,
          borderRadius: "13px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "19px",
          flexShrink: 0,
        }}
      >
        {tx.icon}
      </div>
      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: G.text,
            marginBottom: "3px",
          }}
        >
          {tx.name}
        </p>
        <p style={{ fontSize: "12px", color: G.muted }}>{tx.date}</p>
      </div>
      {/* Amount + status */}
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <p
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: isIncome ? G.success : G.text,
            marginBottom: "3px",
          }}
        >
          {isIncome ? "+" : "-"}AED {Math.abs(tx.amount).toFixed(2)}
        </p>
        {tx.status === "pending" ? (
          <Badge color={G.warning}>Pending</Badge>
        ) : (
          <span style={{ fontSize: "11px", color: G.muted }}>✓ Done</span>
        )}
      </div>
    </div>
  );
}
