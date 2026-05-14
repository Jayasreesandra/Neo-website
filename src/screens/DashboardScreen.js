// src/screens/DashboardScreen.js

import { useState } from "react";

import { useApp } from "../context/AppContext";

import { CARDS, TRANSACTIONS, CASHFLOW, CATEGORIES } from "../data/mockData";

import { G, theme } from "../styles/theme";

import { Card, SectionHeader, StatCard } from "../components/UI";

import BankCard from "../components/BankCard";

import TransactionRow from "../components/TransactionRow";

import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const TX_FILTERS = [
  "All",
  "Income",
  "Shopping",
  "Food",
  "Travel",
  "Bills",
  "Entertainment",
];

const QUICK_ACTIONS = [
  { icon: "↗", label: "Send", screen: "sendmoney" },

  { icon: "↙", label: "Receive", screen: null },

  { icon: "⟳", label: "Exchange", screen: null },

  { icon: "⊕", label: "Top Up", screen: null },
];

export default function DashboardScreen() {
  const { user, setScreen, unreadCount } = useApp();

  const [activeCard, setActiveCard] = useState(0);

  const [filter, setFilter] = useState("All");

  const card = CARDS[activeCard];

  const filtered =
    filter === "All"
      ? TRANSACTIONS
      : TRANSACTIONS.filter((t) => t.category === filter);

  return (
    <div style={{ padding: "28px", fontFamily: theme.font.body }}>
      {/* Page header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "28px",
        }}
      >
        <div>
          <p style={{ color: G.muted, fontSize: "14px", marginBottom: "4px" }}>
            Good morning 👋
          </p>
          <h1
            style={{
              fontFamily: theme.font.heading,
              fontSize: "28px",
              color: G.text,
            }}
          >
            {user?.name?.split(" ")[0]}
          </h1>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => setScreen("notifications")}
            style={{
              position: "relative",
              background: G.surfaceHigh,
              border: `1px solid ${G.border}`,
              borderRadius: "14px",
              width: 44,
              height: 44,
              cursor: "pointer",
              fontSize: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            🔔
            {unreadCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: G.accent,
                }}
              />
            )}
          </button>
          <div
            style={{
              background: `linear-gradient(135deg,${G.accent}22,${G.accentBlue}22)`,
              border: `1px solid ${G.accent}44`,
              borderRadius: "14px",
              padding: "10px 18px",
              fontSize: "13px",
              color: G.accent,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            + Top Up
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "24px",
        }}
      >
        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Card display */}
          <div style={{ marginBottom: "20px" }}>
            <BankCard card={card} isActive />

            {/* Card switcher */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "14px",
                justifyContent: "center",
              }}
            >
              {CARDS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveCard(i)}
                  style={{
                    width: i === activeCard ? 24 : 7,
                    height: 7,
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    background: i === activeCard ? card.accent : G.border,
                    transition: "all 0.35s",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {QUICK_ACTIONS.map((btn) => (
              <button
                key={btn.label}
                onClick={() => btn.screen && setScreen(btn.screen)}
                style={{
                  background: G.surface,
                  border: `1px solid ${G.border}`,
                  borderRadius: "18px",
                  padding: "16px 8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = G.accent;
                  e.currentTarget.style.background = "#00E5C310";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = G.border;
                  e.currentTarget.style.background = G.surface;
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: G.surfaceHigh,
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    color: G.accent,
                  }}
                >
                  {btn.icon}
                </div>
                <span
                  style={{ fontSize: "12px", color: G.muted, fontWeight: 500 }}
                >
                  {btn.label}
                </span>
              </button>
            ))}
          </div>

          {/* Cash flow chart */}
          <Card>
            <SectionHeader title="Cash Flow" />
            <div style={{ display: "flex", gap: "16px", marginBottom: "12px" }}>
              <span style={{ fontSize: "12px", color: G.accent }}>
                ● Income
              </span>
              <span style={{ fontSize: "12px", color: "#A78BFA" }}>
                ● Expense
              </span>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={CASHFLOW}>
                <defs>
                  <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={G.accent} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={G.accent} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  tick={{ fill: G.muted, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: G.surfaceHigh,
                    border: `1px solid ${G.border}`,
                    borderRadius: "10px",
                    color: G.text,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke={G.accent}
                  strokeWidth={2}
                  fill="url(#ig)"
                />
                <Area
                  type="monotone"
                  dataKey="expense"
                  stroke="#A78BFA"
                  strokeWidth={2}
                  fill="url(#eg)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <StatCard
              label="Income"
              value="AED 7,000"
              change="+18% vs last month"
              up={true}
            />
            <StatCard
              label="Expenses"
              value="AED 3,400"
              change="+5% vs last month"
              up={false}
            />
          </div>

          {/* Spending Breakdown */}
          <Card>
            <SectionHeader
              title="Breakdown"
              action={() => setScreen("analytics")}
              actionLabel="Full report"
            />
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "14px",
              }}
            >
              <PieChart width={150} height={150}>
                <Pie
                  data={CATEGORIES}
                  cx={70}
                  cy={70}
                  innerRadius={42}
                  outerRadius={70}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {CATEGORIES.map((c, i) => (
                    <Cell key={i} fill={c.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>

            {CATEGORIES.map((c) => (
              <div
                key={c.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: c.color,
                    }}
                  />
                  <span style={{ fontSize: "13px", color: G.muted }}>
                    {c.name}
                  </span>
                </div>
                <span
                  style={{ fontSize: "13px", fontWeight: 600, color: G.text }}
                >
                  {c.value}%
                </span>
              </div>
            ))}
          </Card>

          {/* Transactions */}
          <Card style={{ flex: 1 }}>
            <SectionHeader title="Transactions" />

            {/* Filter chips */}
            <div
              style={{
                display: "flex",
                gap: "6px",
                overflowX: "auto",
                paddingBottom: "10px",
                marginBottom: "6px",
              }}
            >
              {TX_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    flexShrink: 0,
                    padding: "5px 12px",
                    borderRadius: "20px",
                    cursor: "pointer",

                    border: `1px solid ${filter === f ? G.accent : G.border}`,

                    background: filter === f ? "#00E5C322" : "transparent",

                    color: filter === f ? G.accent : G.muted,

                    fontSize: "12px",
                    fontFamily: theme.font.body,
                    transition: "all 0.2s",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              {filtered.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
