import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { USERS } from "../data/mockData";
import { G, theme, globalCSS } from "../styles/theme";
import { Spinner, Button } from "../components/UI";
// ── Step 1: Phone ─────────────────────────────────────────────────────────────
function PhoneStep({ phone, setPhone, onNext, error, loading }) {
  return (
    <div className="fade-up">
      <h2
        style={{
          fontSize: "22px",
          fontWeight: 700,
          color: G.text,
          marginBottom: "6px",
          fontFamily: theme.font.heading,
        }}
      >
        Welcome back 👋
      </h2>
      <p style={{ color: G.muted, fontSize: "14px", marginBottom: "28px" }}>
        Enter your phone number to receive an OTP
      </p>
      <label
        style={{
          display: "block",
          color: G.muted,
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "1px",
          marginBottom: "8px",
        }}
      >
        PHONE NUMBER
      </label>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <div
          style={{
            background: G.surfaceHigh,
            border: `1px solid ${G.border}`,
            borderRadius: theme.radius.md,
            padding: "14px 16px",
            color: G.text,
            fontSize: "15px",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          🇦🇪 +971
        </div>
        <input
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value.replace(/\D/, "").slice(0, 10))
          }
          onKeyDown={(e) => e.key === "Enter" && onNext()}
          placeholder="50 123 4567"
          style={{
            flex: 1,
            background: G.surfaceHigh,
            border: `1px solid ${error ? G.danger : G.border}`,
            borderRadius: theme.radius.md,
            padding: "14px 16px",
            color: G.text,
            fontSize: "16px",
            outline: "none",
            fontFamily: theme.font.body,
          }}
        />
      </div>
      {error && (
        <p style={{ color: G.danger, fontSize: "13px", marginBottom: "14px" }}>
          ⚠ {error}
        </p>
      )}
      <button
        className="hover-lift hover-glow"
        onClick={onNext}
        disabled={loading}
        style={{
          width: "100%",
          background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
          border: "none",
          borderRadius: theme.radius.md,
          padding: "16px",
          color: "#070B12",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: theme.font.body,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        {loading ? <Spinner color="#070B12" /> : "Send OTP →"}
      </button>
      <div
        style={{
          marginTop: "28px",
          background: G.surfaceHigh,
          borderRadius: theme.radius.md,
          padding: "16px",
          border: `1px solid ${G.border}`,
        }}
      >
        <p style={{ color: G.muted, fontSize: "12px", marginBottom: "6px" }}>
          🔐 Demo Credentials
        </p>
        <p style={{ color: G.accent, fontSize: "13px", fontWeight: 600 }}>
          Phone: 9652628910 &nbsp;|&nbsp; OTP: 1 2 3 4 5
        </p>
      </div>
    </div>
  );
}
// ── Step 2: OTP ───────────────────────────────────────────────────────────────
function OTPStep({ phone, otp, setOtp, onVerify, onBack, error, loading }) {
  const refs = [useRef(), useRef(), useRef(), useRef(), useRef()];
  const [countdown, setCountdown] = useState(30);
  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);
  const handleChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otp];
    next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 4) refs[i + 1].current?.focus();
  };
  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) refs[i - 1].current?.focus();
  };
  return (
    <div className="fade-up">
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: G.muted,
          cursor: "pointer",
          fontSize: "13px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontFamily: theme.font.body,
        }}
      >
        ← Back
      </button>
      <h2
        style={{
          fontSize: "22px",
          fontWeight: 700,
          color: G.text,
          marginBottom: "6px",
          fontFamily: theme.font.heading,
        }}
      >
        Verify your number
      </h2>
      <p style={{ color: G.muted, fontSize: "14px", marginBottom: "32px" }}>
        OTP sent to <strong style={{ color: G.text }}>+971 {phone}</strong>
      </p>
      {/* OTP boxes */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "28px",
        }}
      >
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={refs[i]}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKey(i, e)}
            maxLength={1}
            type="tel"
            style={{
              width: 56,
              height: 62,
              textAlign: "center",
              background: digit ? "#00E5C315" : G.surfaceHigh,
              border: `2px solid ${digit ? G.accent : G.border}`,
              borderRadius: "16px",
              color: G.text,
              fontSize: "24px",
              fontWeight: 800,
              outline: "none",
              transition: "all 0.2s",
              fontFamily: theme.font.body,
            }}
          />
        ))}
      </div>
      {error && (
        <p
          style={{
            color: G.danger,
            fontSize: "13px",
            marginBottom: "14px",
            textAlign: "center",
          }}
        >
          ⚠ {error}
        </p>
      )}
      <button
        className="hover-lift hover-glow"
        onClick={onVerify}
        disabled={loading}
        style={{
          width: "100%",
          background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
          border: "none",
          borderRadius: theme.radius.md,
          padding: "16px",
          color: "#070B12",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: theme.font.body,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        {loading ? <Spinner color="#070B12" /> : "Verify & Login ✓"}
      </button>
      <p style={{ textAlign: "center", color: G.muted, fontSize: "13px" }}>
        {countdown > 0 ? (
          `Resend OTP in ${countdown}s`
        ) : (
          <span
            onClick={() => setCountdown(30)}
            style={{ color: G.accent, cursor: "pointer", fontWeight: 600 }}
          >
            Resend OTP
          </span>
        )}
      </p>
    </div>
  );
}
// ── Main Login Screen ─────────────────────────────────────────────────────────
export default function LoginScreen() {
  const { login } = useApp();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handlePhone = () => {
    if (phone.length < 10) {
      setError("Enter a valid 10-digit phone number");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 1200);
  };
  const handleVerify = () => {
    const code = otp.join("");
    if (code.length < 5) {
      setError("Please enter the complete 5-digit OTP");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find((u) => u.phone === phone && u.otp === code);
      if (user) {
        login(user);
      } else {
        setLoading(false);
        setError("Invalid OTP. Use 12345 for demo.");
      }
    }, 1400);
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: G.bg,
        display: "flex",
        fontFamily: theme.font.body,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{globalCSS}</style>
      {/* Animated background orbs */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: "10%",
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle,#00E5C322 0%,transparent 70%)",
          animation: "pulse 5s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "8%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "radial-gradient(circle,#38BDF822 0%,transparent 70%)",
          animation: "pulse 5s ease-in-out infinite 2.5s",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "20%",
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "radial-gradient(circle,#A78BFA18 0%,transparent 70%)",
          animation: "pulse 4s ease-in-out infinite 1s",
        }}
      />
      {/* Left branding panel */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              boxShadow: "0 8px 24px #00E5C340",
            }}
          >
            ◈
          </div>
          <span
            style={{
              fontSize: "26px",
              fontFamily: theme.font.heading,
              background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            NeoVault
          </span>
        </div>
        <h1
          style={{
            fontFamily: theme.font.heading,
            fontSize: "52px",
            lineHeight: 1.15,
            color: G.text,
            marginBottom: "20px",
            maxWidth: "440px",
          }}
        >
          Banking made{" "}
          <span
            style={{
              background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            smarter
          </span>
        </h1>
        <p
          style={{
            color: G.muted,
            fontSize: "17px",
            lineHeight: 1.7,
            maxWidth: "380px",
            marginBottom: "48px",
          }}
        >
          Send money globally, track your spending, and manage your finances —
          all in one beautifully designed app.
        </p>
        {/* Feature pills */}
        {[
          { icon: "🔐", text: "Bank-grade security" },
          { icon: "💸", text: "Zero-fee international transfers" },
          { icon: "📊", text: "Real-time spending insights" },
        ].map((f) => (
          <div
            key={f.text}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: G.surfaceHigh,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                border: `1px solid ${G.border}`,
              }}
            >
              {f.icon}
            </div>
            <span style={{ color: G.text, fontSize: "15px" }}>{f.text}</span>
          </div>
        ))}
      </div>
      {/* Right login form panel */}
      <div
        style={{
          width: "480px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            background: G.surface,
            borderRadius: "28px",
            border: `1px solid ${G.border}`,
            padding: "40px",
            boxShadow: "0 40px 80px #00000088",
          }}
        >
          {/* Logo for mobile */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div
              style={{
                width: 52,
                height: 52,
                background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
                borderRadius: "16px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                boxShadow: "0 8px 24px #00E5C340",
                marginBottom: "12px",
              }}
            >
              ◈
            </div>
            <p style={{ color: G.muted, fontSize: "13px" }}>
              Sign in to your account
            </p>
          </div>
          {step === "phone" ? (
            <PhoneStep
              phone={phone}
              setPhone={setPhone}
              onNext={handlePhone}
              error={error}
              loading={loading}
            />
          ) : (
            <OTPStep
              phone={phone}
              otp={otp}
              setOtp={setOtp}
              onVerify={handleVerify}
              onBack={() => {
                setStep("phone");
                setOtp(["", "", "", "", ""]);
                setError("");
              }}
              error={error}
              loading={loading}
            />
          )}
        </div>
      </div>
    </div>
  );
}
