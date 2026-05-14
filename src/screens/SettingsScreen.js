import { useState } from "react";
import { useApp } from "../context/AppContext";
import { G, theme } from "../styles/theme";
import { Card, SectionHeader, Avatar, Badge, Button } from "../components/UI";

function Toggle({ on, onChange }) {
  return (
    <div
      onClick={() => onChange(!on)}
      style={{
        width: 44,
        height: 24,
        borderRadius: "12px",
        background: on ? G.accent : G.border,
        cursor: "pointer",
        position: "relative",
        transition: "background 0.3s",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 3,
          left: on ? 23 : 3,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.3s",
          boxShadow: "0 2px 6px #00000040",
        }}
      />
    </div>
  );
}

function SettingRow({
  icon,
  label,
  sub,
  value,
  toggle,
  onToggle,
  onClick,
  danger,
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "16px 20px",
        borderBottom: `1px solid ${G.border}`,
        cursor: onClick || onToggle ? "pointer" : "default",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => {
        if (onClick) e.currentTarget.style.background = G.surfaceHigh;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          background: G.surfaceHigh,
          borderRadius: "13px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: danger ? G.danger : G.text,
          }}
        >
          {label}
        </p>

        {sub && (
          <p style={{ fontSize: "12px", color: G.muted, marginTop: "2px" }}>
            {sub}
          </p>
        )}
      </div>

      {toggle !== undefined ? (
        <Toggle on={toggle} onChange={onToggle} />
      ) : value ? (
        <span style={{ color: G.muted, fontSize: "13px" }}>{value} ›</span>
      ) : (
        onClick && <span style={{ color: G.muted, fontSize: "18px" }}>›</span>
      )}
    </div>
  );
}

export default function SettingsScreen() {
  const { user, logout } = useApp();

  const [prefs, setPrefs] = useState({
    notifs: true,
    biometric: true,
    darkMode: true,
    newsletter: false,
    twoFA: true,
  });

  const set = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }));

  return (
    <div style={{ padding: "28px", fontFamily: theme.font.body }}>
      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <h1
          style={{
            fontFamily: theme.font.heading,
            fontSize: "28px",
            color: G.text,
          }}
        >
          Settings
        </h1>
        <p style={{ color: G.muted, fontSize: "13px", marginTop: "4px" }}>
          Manage your account preferences
        </p>
      </div>

      {/* Profile card */}
      <Card style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Avatar initials={user?.avatar || "JS"} size={64} />
          <div style={{ flex: 1 }}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: G.text,
                marginBottom: "4px",
              }}
            >
              {user?.name}
            </h2>
            <p
              style={{ color: G.muted, fontSize: "13px", marginBottom: "8px" }}
            >
              {user?.email}
            </p>
            <div style={{ display: "flex", gap: "8px" }}>
              <Badge color={G.accent}>Premium</Badge>
              <Badge color={G.accentBlue}>KYC Verified ✓</Badge>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            Edit Profile
          </Button>
        </div>
      </Card>

      {/* Account section */}
      <div style={{ marginBottom: "20px" }}>
        <p
          style={{
            color: G.muted,
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          ACCOUNT
        </p>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <SettingRow
            icon="👤"
            label="Personal Details"
            sub="Name, DOB, Address"
            onClick={() => {}}
          />
          <SettingRow
            icon="✅"
            label="KYC & Verification"
            sub="Fully verified"
            value="Verified"
          />
          <SettingRow
            icon="🏦"
            label="Linked Bank Accounts"
            sub="2 accounts connected"
            onClick={() => {}}
          />
          <SettingRow
            icon="📄"
            label="Statements & Reports"
            sub="Download PDF statements"
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* Security */}
      <div style={{ marginBottom: "20px" }}>
        <p
          style={{
            color: G.muted,
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          SECURITY
        </p>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <SettingRow
            icon="🔐"
            label="Two-Factor Auth"
            sub="Extra login protection"
            toggle={prefs.twoFA}
            onToggle={set("twoFA")}
          />
          <SettingRow
            icon="👆"
            label="Biometric Login"
            sub="Fingerprint / Face ID"
            toggle={prefs.biometric}
            onToggle={set("biometric")}
          />
          <SettingRow
            icon="🔑"
            label="Change Password"
            sub="Last changed 30 days ago"
            onClick={() => {}}
          />
          <SettingRow
            icon="📱"
            label="Trusted Devices"
            sub="2 devices"
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* Preferences */}
      <div style={{ marginBottom: "20px" }}>
        <p
          style={{
            color: G.muted,
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          PREFERENCES
        </p>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <SettingRow
            icon="🔔"
            label="Push Notifications"
            sub="Payments, alerts, updates"
            toggle={prefs.notifs}
            onToggle={set("notifs")}
          />
          <SettingRow
            icon="🌙"
            label="Dark Mode"
            sub="Currently enabled"
            toggle={prefs.darkMode}
            onToggle={set("darkMode")}
          />
          <SettingRow
            icon="📧"
            label="Newsletter"
            sub="Monthly product updates"
            toggle={prefs.newsletter}
            onToggle={set("newsletter")}
          />
          <SettingRow
            icon="🌍"
            label="Language & Region"
            sub="English · AED"
            onClick={() => {}}
          />
          <SettingRow
            icon="💱"
            label="Default Currency"
            sub="UAE Dirham (AED)"
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* Support */}
      <div style={{ marginBottom: "20px" }}>
        <p
          style={{
            color: G.muted,
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          SUPPORT
        </p>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <SettingRow
            icon="🆘"
            label="Help & Support"
            sub="24/7 live chat available"
            onClick={() => {}}
          />
          <SettingRow
            icon="📞"
            label="Contact Us"
            sub="+971 800 NEOVAULT"
            onClick={() => {}}
          />
          <SettingRow
            icon="⭐"
            label="Rate the App"
            sub="Share your feedback"
            onClick={() => {}}
          />
          <SettingRow
            icon="🔏"
            label="Privacy Policy"
            sub="How we handle your data"
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* Danger zone */}
      <div style={{ marginBottom: "32px" }}>
        <p
          style={{
            color: G.muted,
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "1px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          ACCOUNT ACTIONS
        </p>
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <SettingRow
            icon="⏏"
            label="Sign Out"
            sub="Sign out of this device"
            onClick={logout}
          />
          <SettingRow
            icon="🗑"
            label="Delete Account"
            sub="This action is permanent"
            danger
            onClick={() => {}}
          />
        </Card>
      </div>

      {/* App version */}
      <p style={{ textAlign: "center", color: G.muted, fontSize: "12px" }}>
        NeoVault v1.0.0 · Made with ❤️ for Dubai
      </p>
    </div>
  );
}
