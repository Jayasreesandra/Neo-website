import { useState } from "react";
import { G } from "../styles/theme";
export default function BankCard({ card, isActive, frozen = false }) {
  const [showBal, setShowBal] = useState(true);
  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${card.colors[0]}, ${card.colors[1]})`,
        borderRadius: "28px",
        padding: "28px",
        border: `2px solid ${isActive ? card.accent : "transparent"}`,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s",
        filter: frozen ? "grayscale(80%) brightness(0.55)" : "none",
        boxShadow: isActive ? `0 20px 50px ${card.accent}30` : "none",
      }}
    >
      {/* Decorative orbs */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: card.accent + "18",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: 40,
          width: 240,
          height: 240,
          borderRadius: "50%",
          background: card.accent + "08",
        }}
      />
      <div style={{ position: "relative" }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "28px",
          }}
        >
          <div>
            <p
              style={{
                color: "#ffffff60",
                fontSize: "11px",
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              TOTAL BALANCE
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#fff" }}>
                {showBal
                  ? `AED ${card.balance.toLocaleString("en-AE", { minimumFractionDigits: 2 })}`
                  : "AED ••••••"}
              </h2>
              <button
                onClick={() => setShowBal((b) => !b)}
                style={{
                  background: "#ffffff18",
                  border: "none",
                  borderRadius: "8px",
                  padding: "4px 9px",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                {showBal ? "👁" : "🙈"}
              </button>
            </div>
            <p
              style={{
                color: card.accent,
                fontSize: "13px",
                marginTop: "6px",
                fontWeight: 600,
              }}
            >
              ↑ +12.4% this month
            </p>
          </div>
          <div
            style={{
              background: "#ffffff18",
              borderRadius: "10px",
              padding: "6px 14px",
              fontSize: "13px",
              color: "#fff",
              fontWeight: 600,
            }}
          >
            {card.type}
          </div>
        </div>
        {/* Chip */}
        <div
          style={{
            width: 40,
            height: 30,
            background: card.accent + "80",
            borderRadius: "6px",
            marginBottom: "20px",
          }}
        />
        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <p
              style={{
                color: "#ffffff50",
                fontSize: "10px",
                letterSpacing: "2px",
                marginBottom: "4px",
              }}
            >
              CARD NUMBER
            </p>
            <p
              style={{
                fontSize: "15px",
                fontWeight: 500,
                letterSpacing: "2px",
                color: "#fff",
              }}
            >
              {card.number}
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                color: "#ffffff50",
                fontSize: "10px",
                letterSpacing: "1px",
                marginBottom: "4px",
              }}
            >
              EXPIRES
            </p>
            <p style={{ fontSize: "14px", fontWeight: 500, color: "#fff" }}>
              {card.expiry}
            </p>
          </div>
        </div>
      </div>
      {/* Frozen overlay */}
      {frozen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#00000055",
            borderRadius: "28px",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span style={{ fontSize: "36px" }}>🧊</span>
          <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
            Card Frozen
          </p>
        </div>
      )}
    </div>
  );
}
