import { useState, useRef } from "react";
import { useApp } from "../context/AppContext";
import { CONTACTS } from "../data/mockData";
import { G, theme } from "../styles/theme";
import { Card, Button, Input, Spinner, Avatar } from "../components/UI";
const QUICK_AMOUNTS = [100, 250, 500, 1000];
// ── Step 1: Recipient ─────────────────────────────────────────────────────────
function StepRecipient({ form, setForm, errors }) {
  return (
    <div className="fade-up">
      <p style={{ color: G.muted, fontSize: "14px", marginBottom: "16px" }}>
        Choose from recent contacts
      </p>
      {/* Contact avatars */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "10px",
          marginBottom: "24px",
        }}
      >
        {CONTACTS.map((c) => (
          <button
            key={c.name}
            onClick={() =>
              setForm((f) => ({ ...f, contact: c.name, recipient: c.name }))
            }
            style={{
              background: form.contact === c.name ? "#00E5C318" : G.surfaceHigh,
              border: `1px solid ${form.contact === c.name ? G.accent : G.border}`,
              borderRadius: "16px",
              padding: "14px 8px",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.2s",
            }}
          >
            <Avatar initials={c.avatar} color={c.color} size={38} />
            <p
              style={{
                fontSize: "11px",
                color: form.contact === c.name ? G.accent : G.muted,
                marginTop: "8px",
              }}
            >
              {c.name}
            </p>
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div style={{ flex: 1, height: "1px", background: G.border }} />
        <span style={{ color: G.muted, fontSize: "12px" }}>
          or enter manually
        </span>
        <div style={{ flex: 1, height: "1px", background: G.border }} />
      </div>
      <Input
        label="Recipient name or account"
        value={form.recipient}
        onChange={(e) =>
          setForm((f) => ({ ...f, recipient: e.target.value, contact: "" }))
        }
        placeholder="e.g. Sara Ahmed or AC123456"
        error={errors.recipient}
      />
    </div>
  );
}
// ── Step 2: Amount ────────────────────────────────────────────────────────────
function StepAmount({ form, setForm, errors }) {
  return (
    <div className="fade-up">
      {/* Big amount input */}
      <div
        style={{
          background: G.surfaceHigh,
          borderRadius: "20px",
          padding: "28px",
          textAlign: "center",
          marginBottom: "20px",
          border: `1px solid ${errors.amount ? G.danger : G.border}`,
        }}
      >
        <p
          style={{
            color: G.muted,
            fontSize: "12px",
            letterSpacing: "1px",
            marginBottom: "10px",
          }}
        >
          AMOUNT TO SEND
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: G.accent, fontSize: "26px", fontWeight: 700 }}>
            AED
          </span>
          <input
            type="number"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
            placeholder="0.00"
            autoFocus
            style={{
              background: "none",
              border: "none",
              color: G.text,
              fontSize: "46px",
              fontWeight: 800,
              width: "180px",
              outline: "none",
              textAlign: "center",
              fontFamily: theme.font.body,
            }}
          />
        </div>
        <p style={{ color: G.muted, fontSize: "13px", marginTop: "10px" }}>
          Available balance:{" "}
          <strong style={{ color: G.success }}>AED 12,450.80</strong>
        </p>
        {errors.amount && (
          <p style={{ color: G.danger, fontSize: "13px", marginTop: "8px" }}>
            ⚠ {errors.amount}
          </p>
        )}
      </div>
      {/* Quick amounts */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {QUICK_AMOUNTS.map((q) => (
          <button
            key={q}
            onClick={() => setForm((f) => ({ ...f, amount: String(q) }))}
            style={{
              flex: 1,
              background:
                String(form.amount) === String(q) ? "#00E5C318" : G.surfaceHigh,
              border: `1px solid ${String(form.amount) === String(q) ? G.accent : G.border}`,
              borderRadius: "12px",
              padding: "12px 0",
              color: String(form.amount) === String(q) ? G.accent : G.muted,
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: theme.font.body,
            }}
          >
            {q}
          </button>
        ))}
      </div>
      <Input
        label="Add a note (optional)"
        value={form.note}
        onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
        placeholder="What's this for?"
      />
    </div>
  );
}
// ── Step 3: Review ────────────────────────────────────────────────────────────
function StepReview({ form }) {
  const rows = [
    ["To", form.recipient],
    ["Amount", `AED ${parseFloat(form.amount || 0).toFixed(2)}`],
    ["Transfer Fee", "AED 0.00"],
    ["Exchange Rate", "1 AED = 1 AED"],
    ["Note", form.note || "—"],
  ];
  return (
    <div className="fade-up">
      <div
        style={{
          background: G.surfaceHigh,
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "20px",
          border: `1px solid ${G.border}`,
        }}
      >
        {rows.map(([k, v], i) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "11px 0",
              borderBottom:
                i < rows.length - 1 ? `1px solid ${G.border}` : "none",
            }}
          >
            <span style={{ color: G.muted, fontSize: "14px" }}>{k}</span>
            <span
              style={{
                color: k === "Amount" ? G.accent : G.text,
                fontSize: "14px",
                fontWeight: k === "Amount" ? 700 : 500,
              }}
            >
              {v}
            </span>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: "14px",
            marginTop: "4px",
          }}
        >
          <span style={{ color: G.text, fontSize: "16px", fontWeight: 700 }}>
            Total Deducted
          </span>
          <span style={{ color: G.accent, fontSize: "20px", fontWeight: 800 }}>
            AED {parseFloat(form.amount || 0).toFixed(2)}
          </span>
        </div>
      </div>
      {/* Warning */}
      <div
        style={{
          background: "#FBBF2412",
          border: "1px solid #FBBF2435",
          borderRadius: "14px",
          padding: "14px 18px",
          display: "flex",
          gap: "12px",
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: "18px" }}>⚠️</span>
        <p style={{ color: "#FDE68A", fontSize: "13px", lineHeight: 1.6 }}>
          Please verify all details. Transfers cannot be reversed once
          authorized.
        </p>
      </div>
    </div>
  );
}
// ── Step 4: PIN ───────────────────────────────────────────────────────────────
function StepPin({ onSubmit, loading }) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const refs = [useRef(), useRef(), useRef(), useRef()];
  const handleChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const p = [...pin];
    p[i] = val.slice(-1);
    setPin(p);
    if (val && i < 3) refs[i + 1].current?.focus();
    if (i === 3 && val) {
      const full = [...p];
      setTimeout(() => onSubmit(full), 300);
    }
  };
  const handleKey = (i, e) => {
    if (e.key === "Backspace" && !pin[i] && i > 0) refs[i - 1].current?.focus();
  };
  return (
    <div className="fade-up" style={{ textAlign: "center" }}>
      <div
        style={{
          width: 64,
          height: 64,
          background: "linear-gradient(135deg,#00E5C3,#38BDF8)",
          borderRadius: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          margin: "0 auto 24px",
        }}
      >
        🔐
      </div>
      <p
        style={{
          color: G.text,
          fontSize: "16px",
          fontWeight: 600,
          marginBottom: "8px",
        }}
      >
        Enter your 4-digit PIN
      </p>
      <p style={{ color: G.muted, fontSize: "13px", marginBottom: "32px" }}>
        Authorize this transaction securely
      </p>
      <div style={{ display: "flex", gap: "14px", justifyContent: "center" }}>
        {pin.map((d, i) => (
          <input
            key={i}
            ref={refs[i]}
            type="password"
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKey(i, e)}
            maxLength={1}
            style={{
              width: 64,
              height: 68,
              textAlign: "center",
              background: d ? "#00E5C318" : G.surfaceHigh,
              border: `2px solid ${d ? G.accent : G.border}`,
              borderRadius: "18px",
              color: G.text,
              fontSize: "26px",
              fontWeight: 800,
              outline: "none",
              fontFamily: theme.font.body,
              transition: "all 0.2s",
            }}
          />
        ))}
      </div>
      {loading && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            marginTop: "24px",
            color: G.accent,
          }}
        >
          <Spinner size={20} color={G.accent} /> Processing...
        </div>
      )}
      <p style={{ color: G.muted, fontSize: "12px", marginTop: "20px" }}>
        Enter any 4 digits to authorize (demo)
      </p>
    </div>
  );
}
// ── Main Screen ───────────────────────────────────────────────────────────────
export default function SendMoneyScreen() {
  const { setScreen, showToast } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    contact: "",
    recipient: "",
    amount: "",
    note: "",
  });
  const [errors, setErrors] = useState({});
  const STEPS = ["Recipient", "Amount", "Review", "Authorize"];
  const validate = () => {
    const e = {};
    if (step === 1 && !form.recipient.trim())
      e.recipient = "Please select or enter a recipient";
    if (step === 2) {
      if (!form.amount || isNaN(form.amount) || +form.amount <= 0)
        e.amount = "Enter a valid amount";
      if (+form.amount > 12450.8) e.amount = "Insufficient balance";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const next = () => {
    if (validate()) setStep((s) => s + 1);
  };
  const handlePin = (pin) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showToast(
        `AED ${parseFloat(form.amount).toFixed(2)} sent to ${form.recipient} ✓`,
        "success",
      );
      setScreen("dashboard");
    }, 1600);
  };
  return (
    <div style={{ padding: "28px", fontFamily: theme.font.body }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <button
          onClick={() => setScreen("dashboard")}
          style={{
            background: G.surfaceHigh,
            border: `1px solid ${G.border}`,
            borderRadius: "12px",
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: G.muted,
            fontSize: "18px",
          }}
        >
          ←
        </button>
        <div>
          <h1
            style={{
              fontFamily: theme.font.heading,
              fontSize: "26px",
              color: G.text,
            }}
          >
            Send Money
          </h1>
          <p style={{ color: G.muted, fontSize: "13px" }}>
            Step {step} of 4 — {STEPS[step - 1]}
          </p>
        </div>
      </div>
      <div style={{ maxWidth: "520px", margin: "0 auto" }}>
        {/* Progress bar */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "32px" }}>
          {STEPS.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 4,
                borderRadius: "4px",
                background: i < step ? G.accent : G.border,
                transition: "background 0.4s",
              }}
            />
          ))}
        </div>
        {/* Step label */}
        <h2
          style={{
            fontFamily: theme.font.heading,
            fontSize: "22px",
            color: G.text,
            marginBottom: "24px",
          }}
        >
          {step === 1
            ? "Who are you sending to?"
            : step === 2
              ? "How much to send?"
              : step === 3
                ? "Review your transfer"
                : "Authorize with PIN"}
        </h2>
        {/* Step content */}
        <Card style={{ marginBottom: "24px" }}>
          {step === 1 && (
            <StepRecipient form={form} setForm={setForm} errors={errors} />
          )}
          {step === 2 && (
            <StepAmount form={form} setForm={setForm} errors={errors} />
          )}
          {step === 3 && <StepReview form={form} />}
          {step === 4 && <StepPin onSubmit={handlePin} loading={loading} />}
        </Card>
        {/* Navigation buttons */}
        {step < 4 && (
          <div style={{ display: "flex", gap: "12px" }}>
            {step > 1 && (
              <Button
                variant="ghost"
                onClick={() => setStep((s) => s - 1)}
                style={{ flex: 1 }}
              >
                ← Back
              </Button>
            )}
            <Button onClick={next} style={{ flex: 2 }}>
              {step === 3 ? "Authorize →" : "Continue →"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
