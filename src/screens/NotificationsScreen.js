// src/screens/NotificationsScreen.js

import { useApp } from "../context/AppContext";
import { G, theme } from "../styles/theme";
import { Card, Button, Badge } from "../components/UI";

const TYPE_CONFIG = {
  success: { color: "#34D399", bg: "#34D39918", label: "Success" },
  warning: { color: "#FBBF24", bg: "#FBBF2418", label: "Warning" },
  info: { color: "#38BDF8", bg: "#38BDF818", label: "Info" },
  danger: { color: "#F87171", bg: "#F8717118", label: "Alert" },
};

export default function NotificationsScreen() {
  const { notifications, markAllRead, markRead, unreadCount } = useApp();

  const grouped = {
    Today: notifications.slice(0, 2),
    Earlier: notifications.slice(2),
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
          <h1
            style={{
              fontFamily: theme.font.heading,
              fontSize: "28px",
              color: G.text,
            }}
          >
            Notifications
          </h1>
          <p style={{ color: G.muted, fontSize: "13px", marginTop: "4px" }}>
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "All caught up! ✓"}
          </p>
        </div>

        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {/* Notification groups */}

      {Object.entries(grouped).map(([group, items]) => (
        <div key={group} style={{ marginBottom: "28px" }}>
          <p
            style={{
              color: G.muted,
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "1px",
              marginBottom: "12px",
            }}
          >
            {group.toUpperCase()}
          </p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {items.map((n) => {
              const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.info;

              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  style={{
                    display: "flex",
                    gap: "16px",
                    padding: "18px 20px",

                    background: n.read ? G.surface : G.surfaceHigh,

                    border: `1px solid ${n.read ? G.border : G.border}`,

                    borderLeft: `4px solid ${n.read ? G.border : cfg.color}`,

                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = G.surfaceHigh)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = n.read
                      ? G.surface
                      : G.surfaceHigh)
                  }
                >
                  {/* Icon */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "14px",
                      background: cfg.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "22px",
                      flexShrink: 0,
                    }}
                  >
                    {n.icon}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "5px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "15px",
                          fontWeight: n.read ? 500 : 700,
                          color: G.text,
                        }}
                      >
                        {n.title}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          flexShrink: 0,
                          marginLeft: "12px",
                        }}
                      >
                        {!n.read && (
                          <div
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: cfg.color,
                            }}
                          />
                        )}
                        <Badge color={cfg.color}>{cfg.label}</Badge>
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        color: G.muted,
                        lineHeight: 1.6,
                        marginBottom: "8px",
                      }}
                    >
                      {n.msg}
                    </p>
                    <p style={{ fontSize: "11px", color: cfg.color }}>
                      {n.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Empty state */}

      {notifications.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <p style={{ fontSize: "48px", marginBottom: "16px" }}>🔔</p>
          <p
            style={{
              color: G.text,
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            No notifications yet
          </p>
          <p style={{ color: G.muted, fontSize: "14px" }}>
            We'll notify you about payments, alerts, and updates here.
          </p>
        </div>
      )}
    </div>
  );
}
