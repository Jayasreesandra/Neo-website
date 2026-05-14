import { useState } from "react";
import { CASHFLOW, CATEGORIES, WEEKLY, TRANSACTIONS } from "../data/mockData";
import { G, theme } from "../styles/theme";
import { Card, SectionHeader, StatCard, ProgressBar } from "../components/UI";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
const PERIODS = ["Weekly", "Monthly", "Yearly"];
export default function AnalyticsScreen() {
  const [period, setPeriod] = useState("Monthly");
  const totalIncome = TRANSACTIONS.filter((t) => t.amount > 0).reduce(
    (s, t) => s + t.amount,
    0,
  );
  const totalExpense = TRANSACTIONS.filter((t) => t.amount < 0).reduce(
    (s, t) => s + Math.abs(t.amount),
    0,
  );
  const netSavings = totalIncome - totalExpense;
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
            April 2025
          </p>
          <h1
            style={{
              fontFamily: theme.font.heading,
              fontSize: "28px",
              color: G.text,
            }}
          >
            Spending Analytics
          </h1>
        </div>
        {/* Period toggle */}
        <div
          style={{
            display: "flex",
            background: G.surfaceHigh,
            borderRadius: "12px",
            padding: "4px",
            border: `1px solid ${G.border}`,
          }}
        >
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "8px 18px",
                borderRadius: "10px",
                border: "none",
                background: period === p ? G.accent : "none",
                color: period === p ? "#070B12" : G.muted,
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: theme.font.body,
                transition: "all 0.2s",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {/* Summary stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <StatCard
          label="Total Income"
          value={`AED ${totalIncome.toLocaleString("en-AE", { minimumFractionDigits: 2 })}`}
          change="+18% vs last month"
          up={true}
        />
        <StatCard
          label="Total Spent"
          value={`AED ${totalExpense.toLocaleString("en-AE", { minimumFractionDigits: 2 })}`}
          change="+5% vs last month"
          up={false}
        />
        <StatCard
          label="Net Savings"
          value={`AED ${netSavings.toLocaleString("en-AE", { minimumFractionDigits: 2 })}`}
          change="+31% vs last month"
          up={true}
        />
      </div>
      {/* Charts row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* Cash flow area chart */}
        <Card>
          <SectionHeader title="Cash Flow" />
          <div style={{ display: "flex", gap: "16px", marginBottom: "14px" }}>
            <span style={{ fontSize: "12px", color: G.accent }}>● Income</span>
            <span style={{ fontSize: "12px", color: "#A78BFA" }}>
              ● Expense
            </span>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={CASHFLOW}>
              <defs>
                <linearGradient id="ig2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={G.accent} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={G.accent} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="eg2" x1="0" y1="0" x2="0" y2="1">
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
              <YAxis
                tick={{ fill: G.muted, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v / 1000}k`}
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
                fill="url(#ig2)"
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#A78BFA"
                strokeWidth={2}
                fill="url(#eg2)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        {/* Daily spend bar chart */}
        <Card>
          <SectionHeader title="Daily Spending" />
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={WEEKLY} barSize={30}>
              <XAxis
                dataKey="day"
                tick={{ fill: G.muted, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: G.muted, fontSize: 11 }}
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
              <Bar
                dataKey="spend"
                fill={G.accent}
                radius={[8, 8, 0, 0]}
                fillOpacity={0.85}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      {/* Spending categories */}
      <Card>
        <SectionHeader title="Spending by Category" />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "220px 1fr",
            gap: "36px",
            alignItems: "center",
          }}
        >
          {/* Pie chart */}
          <PieChart width={220} height={220}>
            <Pie
              data={CATEGORIES}
              cx={105}
              cy={105}
              innerRadius={60}
              outerRadius={100}
              dataKey="value"
              strokeWidth={0}
            >
              {CATEGORIES.map((c, i) => (
                <Cell key={i} fill={c.color} />
              ))}
            </Pie>
          </PieChart>
          {/* Category breakdown with bars */}
          <div>
            {CATEGORIES.map((c) => (
              <div key={c.name} style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "7px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: c.color,
                      }}
                    />
                    <span style={{ fontSize: "14px", color: G.text }}>
                      {c.name}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "24px" }}>
                    <span style={{ fontSize: "14px", color: G.muted }}>
                      AED {c.amount}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: G.text,
                        minWidth: "36px",
                        textAlign: "right",
                      }}
                    >
                      {c.value}%
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    height: 7,
                    background: G.border,
                    borderRadius: "4px",
                  }}
                >
                  <div
                    style={{
                      width: `${c.value}%`,
                      height: "100%",
                      background: c.color,
                      borderRadius: "4px",
                      transition: "width 0.9s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
