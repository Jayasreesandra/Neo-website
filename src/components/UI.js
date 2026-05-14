// Shared reusable UI building blocks
import { G, theme } from "../styles/theme";
// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color = "#070B12" }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        border: `3px solid ${color}40`,
        borderTop: `3px solid ${color}`,
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
  );
}
// ── Button ────────────────────────────────────────────────────────────────────
export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  style = {},
  size = "md",
}) {
  const pad = size === "sm" ? "10px 18px" : "15px 24px";
  const base = {
    border: "none",
    borderRadius: theme.radius.md,
    fontFamily: theme.font.body,
    fontWeight: 700,
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: size === "sm" ? "13px" : "15px",
    padding: pad,
    transition: "all 0.2s",
    opacity: disabled ? 0.6 : 1,
    ...style,
  };
  const variants = {
    primary: {
      background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
      color: "#070B12",
    },
    ghost: {
      background: G.surfaceHigh,
      color: G.muted,
      border: `1px solid ${G.border}`,
    },
    danger: {
      background: "#F8717115",
      color: G.danger,
      border: `1px solid ${G.danger}40`,
    },
    outline: {
      background: "transparent",
      color: G.accent,
      border: `1px solid ${G.accent}`,
    },
  };
  return (
    <button
      className="hover-lift"
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant] }}
    >
      {children}
    </button>
  );
}
// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  prefix,
  style = {},
}) {
  return (
    <div style={{ marginBottom: "4px" }}>
      {label && (
        <label
          style={{
            display: "block",
            color: G.muted,
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.8px",
            marginBottom: "8px",
          }}
        >
          {label.toUpperCase()}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {prefix && (
          <span
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: G.accent,
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            {prefix}
          </span>
        )}
        <input
          value={value}
          onChange={onChange}
          type={type}
          placeholder={placeholder}
          style={{
            width: "100%",
            boxSizing: "border-box",
            background: G.surfaceHigh,
            border: `1px solid ${error ? G.danger : G.border}`,
            borderRadius: theme.radius.md,
            padding: prefix ? "14px 16px 14px 52px" : "14px 16px",
            color: G.text,
            fontSize: "15px",
            outline: "none",
            fontFamily: theme.font.body,
            transition: "border-color 0.2s",
            ...style,
          }}
        />
      </div>
      {error && (
        <p style={{ color: G.danger, fontSize: "12px", marginTop: "6px" }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}
// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, className = "" }) {
  return (
    <div
      className={className}
      style={{
        background: G.surface,
        border: `1px solid ${G.border}`,
        borderRadius: theme.radius.lg,
        padding: "24px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
// ── Section Header ────────────────────────────────────────────────────────────
export function SectionHeader({ title, action, actionLabel }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "18px",
      }}
    >
      <h3
        style={{
          fontSize: "16px",
          fontWeight: 600,
          color: G.text,
          fontFamily: theme.font.body,
        }}
      >
        {title}
      </h3>
      {action && (
        <span
          onClick={action}
          style={{ fontSize: "13px", color: G.accent, cursor: "pointer" }}
        >
          {actionLabel || "See all"}
        </span>
      )}
    </div>
  );
}
// ── Badge ─────────────────────────────────────────────────────────────────────
export function Badge({ children, color = G.accent }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: color + "22",
        color,
        border: `1px solid ${color}44`,
        borderRadius: "20px",
        padding: "3px 10px",
        fontSize: "11px",
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}
// ── Toast ─────────────────────────────────────────────────────────────────────
export function Toast({ msg, type = "success" }) {
  const colors = {
    success: G.success,
    warning: G.warning,
    danger: G.danger,
    info: G.accentBlue,
  };
  const c = colors[type] || G.success;
  return (
    <div
      style={{
        position: "fixed",
        bottom: "28px",
        left: "50%",
        transform: "translateX(-50%)",
        background: c + "22",
        border: `1px solid ${c}66`,
        borderRadius: "16px",
        padding: "14px 24px",
        color: c,
        fontSize: "14px",
        fontWeight: 600,
        zIndex: 9999,
        animation: "toastUp 0.3s ease",
        backdropFilter: "blur(10px)",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {type === "success" ? "✅" : type === "warning" ? "⚠️" : "ℹ️"} {msg}
    </div>
  );
}
// ── Progress Bar ──────────────────────────────────────────────────────────────
export function ProgressBar({
  used,
  total,
  color = G.accent,
  label,
  showValues = true,
}) {
  const pct = Math.min((used / total) * 100, 100);
  return (
    <div style={{ marginBottom: "14px" }}>
      {(label || showValues) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "7px",
          }}
        >
          {label && (
            <span style={{ color: G.muted, fontSize: "13px" }}>{label}</span>
          )}
          {showValues && (
            <span style={{ color: G.text, fontSize: "13px", fontWeight: 600 }}>
              AED {used} / {total}
            </span>
          )}
        </div>
      )}
      <div style={{ height: "7px", background: G.border, borderRadius: "4px" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: color,
            borderRadius: "4px",
            transition: "width 0.8s ease",
          }}
        />
      </div>
    </div>
  );
}
// ── Stat Card ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, change, up, icon }) {
  return (
    <Card>
      <p style={{ color: G.muted, fontSize: "12px", marginBottom: "10px" }}>
        {label}
      </p>
      <p
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: G.text,
          marginBottom: "6px",
        }}
      >
        {value}
      </p>
      <p style={{ fontSize: "12px", color: up ? G.success : G.danger }}>
        {up ? "↑" : "↓"} {change}
      </p>
    </Card>
  );
}
// ── Avatar ────────────────────────────────────────────────────────────────────
export function Avatar({ initials, color = G.accent, size = 40 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2.5,
        background: `linear-gradient(135deg, ${color}, ${color}99)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.32,
        fontWeight: 700,
        color: "#070B12",
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}
// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider() {
  return (
    <div style={{ height: "1px", background: G.border, margin: "4px 0" }} />
  );
}
