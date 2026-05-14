import { useApp } from "../context/AppContext";
import { G, theme } from "../styles/theme";
import { Avatar } from "./UI";
const NAV_ITEMS = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "analytics", icon: "📊", label: "Analytics" },
  { id: "cards", icon: "💳", label: "My Cards" },
  { id: "notifications", icon: "🔔", label: "Notifications" },
  { id: "settings", icon: "⚙️", label: "Settings" },
];
export default function Sidebar() {
  const { screen, setScreen, user, logout, unreadCount } = useApp();
  return (
    <aside
      style={{
        width: "220px",
        flexShrink: 0,
        background: G.surface,
        borderRight: `1px solid ${G.border}`,
        display: "flex",
        flexDirection: "column",
        padding: "28px 14px",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "44px",
          paddingLeft: "8px",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            boxShadow: "0 4px 14px #00E5C340",
          }}
        >
          ◈
        </div>
        <span
          style={{
            fontSize: "20px",
            fontFamily: theme.font.heading,
            background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          NeoVault
        </span>
      </div>
      {/* Nav */}
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = screen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "100%",
                padding: "11px 14px",
                borderRadius: "14px",
                border: "none",
                cursor: "pointer",
                marginBottom: "4px",
                background: isActive ? "#00E5C315" : "transparent",
                color: isActive ? G.accent : G.muted,
                fontSize: "14px",
                fontWeight: isActive ? 600 : 400,
                transition: "all 0.2s",
                textAlign: "left",
                fontFamily: theme.font.body,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = G.surfaceHigh;
                  e.currentTarget.style.color = G.text;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = G.muted;
                }
              }}
            >
              <span style={{ fontSize: "18px" }}>{item.icon}</span>
              {item.label}
              {item.id === "notifications" && unreadCount > 0 && (
                <span
                  style={{
                    marginLeft: "auto",
                    background: G.accent,
                    color: "#070B12",
                    borderRadius: "20px",
                    padding: "1px 7px",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  {unreadCount}
                </span>
              )}
              {isActive && (
                <div
                  style={{
                    marginLeft: "auto",
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: G.accent,
                  }}
                />
              )}
            </button>
          );
        })}
        {/* Send Money shortcut */}
        <button
          onClick={() => setScreen("sendmoney")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            width: "100%",
            padding: "11px 14px",
            borderRadius: "14px",
            border: `1px solid ${G.border}`,
            cursor: "pointer",
            marginTop: "12px",
            background: "linear-gradient(135deg,#00E5C310,#38BDF810)",
            color: G.accent,
            fontSize: "14px",
            fontWeight: 600,
            fontFamily: theme.font.body,
            transition: "all 0.2s",
          }}
        >
          <span style={{ fontSize: "18px" }}>↗</span> Send Money
        </button>
      </nav>
      {/* Sign out */}
      <button
        onClick={logout}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "#F8717115",
          border: `1px solid ${G.danger}40`,
          borderRadius: "14px",
          padding: "11px 14px",
          cursor: "pointer",
          color: G.danger,
          fontSize: "14px",
          fontWeight: 500,
          fontFamily: theme.font.body,
          marginBottom: "12px",
        }}
      >
        <span>⏏</span> Sign Out
      </button>
      {/* User profile */}
      <div
        style={{
          background: G.surfaceHigh,
          borderRadius: "14px",
          padding: "14px",
          border: `1px solid ${G.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Avatar initials={user?.avatar || "JS"} size={36} />
          <div>
            <p style={{ fontSize: "13px", fontWeight: 600, color: G.text }}>
              {user?.name?.split(" ")[0]} S.
            </p>
            <p style={{ fontSize: "11px", color: G.muted }}>Premium · Dubai</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
