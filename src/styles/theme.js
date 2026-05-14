// src/styles/theme.js

// ─── All design tokens in one place ──────────────────────────────────────────

export const theme = {
  colors: {
    bg: "#070B12",
    surface: "#0D1420",
    surfaceHigh: "#131B2A",
    border: "#1C2940",
    text: "#E8F0FE",
    muted: "#5A7099",
    accent: "#00E5C3",
    accentBlue: "#38BDF8",
    purple: "#A78BFA",
    orange: "#FB923C",
    pink: "#F472B6",
    danger: "#F87171",
    warning: "#FBBF24",
    success: "#34D399",
  },

  radius: {
    sm: "10px",
    md: "14px",
    lg: "20px",
    xl: "28px",
  },

  shadow: {
    accent: "0 8px 30px #00E5C340",
    card: "0 24px 60px #00000066",
    modal: "0 40px 100px #000000aa",
  },

  font: {
    body: "'Sora', sans-serif",
    heading: "'Gilda Display', serif",
  },
};

export const G = theme.colors;

// Reusable style helpers

export const flex = (
  align = "center",
  justify = "flex-start",
  dir = "row",
) => ({
  display: "flex",
  alignItems: align,
  justifyContent: justify,
  flexDirection: dir,
});

export const card = (extra = {}) => ({
  background: G.surface,
  border: `1px solid ${G.border}`,
  borderRadius: theme.radius.lg,
  padding: "24px",
  ...extra,
});

export const inputStyle = (error = false) => ({
  width: "100%",
  background: G.surfaceHigh,
  border: `1px solid ${error ? G.danger : G.border}`,
  borderRadius: theme.radius.md,
  padding: "14px 16px",
  color: G.text,
  fontSize: "15px",
  outline: "none",
  fontFamily: theme.font.body,
  boxSizing: "border-box",
  transition: "border-color 0.2s",
});

export const btnPrimary = {
  width: "100%",
  background: "linear-gradient(135deg, #00E5C3, #38BDF8)",
  border: "none",
  borderRadius: theme.radius.md,
  padding: "16px",
  color: "#070B12",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
  fontFamily: theme.font.body,
  transition: "all 0.2s",
};

export const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Gilda+Display&display=swap');
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  body { background:#070B12; color:#E8F0FE; font-family:'Sora',sans-serif; }
  ::-webkit-scrollbar { width:4px; height:4px; }
  ::-webkit-scrollbar-track { background:#0D1420; }
  ::-webkit-scrollbar-thumb { background:#1C2940; border-radius:4px; }
  @keyframes fadeUp   { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes spin     { to{transform:rotate(360deg)} }
  @keyframes slideIn  { from{transform:translateX(100%)} to{transform:translateX(0)} }
  @keyframes pulse    { 0%,100%{transform:scale(1);opacity:.6} 50%{transform:scale(1.12);opacity:1} }
  @keyframes toastUp  { from{opacity:0;transform:translateY(20px) translateX(-50%)} to{opacity:1;transform:translateY(0) translateX(-50%)} }
  .fade-up   { animation: fadeUp  0.4s ease both; }
  .fade-in   { animation: fadeIn  0.3s ease both; }
  .slide-in  { animation: slideIn 0.28s ease both; }
  .hover-lift:hover { transform:translateY(-2px); transition:transform 0.2s; }
  .hover-glow:hover { box-shadow: 0 8px 30px #00E5C340 !important; }
  input:focus { border-color:#00E5C3 !important; box-shadow:0 0 0 3px #00E5C322 !important; }
`;
