import { useState } from "react";
import { CARDS } from "../data/mockData";
import { G, theme } from "../styles/theme";
import {
  Card,
  SectionHeader,
  ProgressBar,
  Badge,
  Button,
} from "../components/UI";
import BankCard from "../components/BankCard";
const CARD_ACTIONS = [
  { icon: "🧊", label: "Freeze", key: "freeze" },
  { icon: "🔄", label: "Replace", key: "replace" },
  { icon: "🔒", label: "Change PIN", key: "pin" },
  { icon: "📋", label: "Statement", key: "stmt" },
];
const LIMITS = [
  { label: "Daily Limit", used: 1200, total: 3000, color: "#00E5C3" },
  { label: "Online Transactions", used: 890, total: 2000, color: "#38BDF8" },
  { label: "International", used: 250, total: 1000, color: "#A78BFA" },
];
const RECENT_BY_CARD = {
  c1: [
    { name: "Netflix", amount: -14.99, icon: "🎬", date: "Today" },
    { name: "Amazon", amount: -89.5, icon: "📦", date: "Yesterday" },
    { name: "Salary", amount: 5800.0, icon: "💼", date: "Today" },
  ],
  c2: [
    { name: "Starbucks", amount: -6.75, icon: "☕", date: "Yesterday" },
    { name: "Uber", amount: -32.5, icon: "🚗", date: "Apr 29" },
    { name: "Talabat", amount: -45.0, icon: "🍕", date: "Apr 27" },
  ],
};
export default function CardsScreen() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [frozen, setFrozen] = useState({ c1: false, c2: false });
  const [showAdd, setShowAdd] = useState(false);
  const card = CARDS[activeIdx];
  const isFrz = frozen[card.id];
  const handleAction = (key) => {
    if (key === "freeze") setFrozen((f) => ({ ...f, [card.id]: !f[card.id] }));
  };
  return (
    <div style={{ padding: "28px", fontFamily: theme.font.body }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "28px",
        }}
      >
        <div>
          <p style={{ color: G.muted, fontSize: "13px", marginBottom: "4px" }}>
            Manage your cards
          </p>
          <h1
            style={{
              fontFamily: theme.font.heading,
              fontSize: "28px",
              color: G.text,
            }}
          >
            My Cards
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowAdd(true)}>
          + Add Card
        </Button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "24px",
        }}
      >
        {/* ── LEFT ── */}
        <div>
          {/* Both cards stacked */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            {CARDS.map((c, i) => (
              <div
                key={c.id}
                onClick={() => setActiveIdx(i)}
                style={{ cursor: "pointer", transition: "transform 0.2s" }}
                onMouseEnter={(e) => {
                  if (i !== activeIdx)
                    e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <BankCard
                  card={c}
                  isActive={i === activeIdx}
                  frozen={frozen[c.id]}
                />
              </div>
            ))}
          </div>
          {/* Add new card placeholder */}
          <div
            style={{
              background: G.surfaceHigh,
              border: `2px dashed ${G.border}`,
              borderRadius: "24px",
              padding: "28px",
              textAlign: "center",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onClick={() => setShowAdd(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = G.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = G.border;
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                background: G.surface,
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                margin: "0 auto 12px",
              }}
            >
              +
            </div>
            <p style={{ color: G.muted, fontSize: "14px", fontWeight: 500 }}>
              Add a new card
            </p>
          </div>
        </div>
        {/* ── RIGHT ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Card actions */}
          <Card>
            <SectionHeader title={`${card.type} ${card.number.slice(-4)}`} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "10px",
              }}
            >
              {CARD_ACTIONS.map((a) => {
                const isFreeze = a.key === "freeze";
                const isActive = isFreeze && isFrz;
                return (
                  <button
                    key={a.key}
                    onClick={() => handleAction(a.key)}
                    style={{
                      background: isActive ? "#F8717118" : G.surfaceHigh,
                      border: `1px solid ${isActive ? G.danger : G.border}`,
                      borderRadius: "16px",
                      padding: "14px 6px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "8px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    <span style={{ fontSize: "22px" }}>
                      {isFreeze && isFrz ? "🔓" : a.icon}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: isActive ? G.danger : G.muted,
                        fontFamily: theme.font.body,
                      }}
                    >
                      {isFreeze ? (isFrz ? "Unfreeze" : "Freeze") : a.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>
          {/* Card status */}
          <Card>
            <SectionHeader title="Card Status" />
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {[
                {
                  label: "Card Status",
                  value: isFrz ? "Frozen 🧊" : "Active ✅",
                  color: isFrz ? G.warning : G.success,
                },
                { label: "Contactless", value: "Enabled", color: G.success },
                {
                  label: "Online Payments",
                  value: "Enabled",
                  color: G.success,
                },
                { label: "International", value: "Enabled", color: G.success },
              ].map((r) => (
                <div
                  key={r.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0",
                    borderBottom: `1px solid ${G.border}`,
                  }}
                >
                  <span style={{ color: G.muted, fontSize: "14px" }}>
                    {r.label}
                  </span>
                  <span
                    style={{
                      color: r.color,
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {r.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
          {/* Spending limits */}
          <Card>
            <SectionHeader title="Spending Limits" />
            {LIMITS.map((l) => (
              <ProgressBar
                key={l.label}
                label={l.label}
                used={l.used}
                total={l.total}
                color={l.color}
              />
            ))}
          </Card>
          {/* Recent transactions for selected card */}
          <Card>
            <SectionHeader title="Recent Activity" />
            {(RECENT_BY_CARD[card.id] || []).map((tx, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 0",
                  borderBottom: i < 2 ? `1px solid ${G.border}` : "none",
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    background: G.surfaceHigh,
                    borderRadius: "11px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "17px",
                  }}
                >
                  {tx.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{ fontSize: "13px", fontWeight: 600, color: G.text }}
                  >
                    {tx.name}
                  </p>
                  <p style={{ fontSize: "11px", color: G.muted }}>{tx.date}</p>
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: tx.amount > 0 ? G.success : G.text,
                  }}
                >
                  {tx.amount > 0 ? "+" : "-"}AED{" "}
                  {Math.abs(tx.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </div>
      {/* Add card modal */}
      {showAdd && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(7,11,18,0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
          }}
        >
          <Card style={{ width: "100%", maxWidth: "420px", padding: "36px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <h2
                style={{
                  fontFamily: theme.font.heading,
                  fontSize: "22px",
                  color: G.text,
                }}
              >
                Add New Card
              </h2>
              <button
                onClick={() => setShowAdd(false)}
                style={{
                  background: G.surfaceHigh,
                  border: `1px solid ${G.border}`,
                  borderRadius: "10px",
                  width: 36,
                  height: 36,
                  color: G.muted,
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                ×
              </button>
            </div>
            <div
              style={{
                background: G.surfaceHigh,
                borderRadius: "16px",
                padding: "24px",
                textAlign: "center",
                marginBottom: "20px",
              }}
            >
              <p
                style={{
                  color: G.muted,
                  fontSize: "30px",
                  marginBottom: "12px",
                }}
              >
                💳
              </p>
              <p style={{ color: G.muted, fontSize: "14px" }}>
                Card linking coming soon.
                <br />
                You can add Visa, Mastercard, or AMEX.
              </p>
            </div>
            <Button onClick={() => setShowAdd(false)}>Got it</Button>
          </Card>
        </div>
      )}
    </div>
  );
}
