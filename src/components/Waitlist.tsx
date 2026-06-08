"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function Waitlist() {
  const t = useTranslations("waitlist");

  const [email,  setEmail]  = useState("");
  const [name,   setName]   = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg,    setMsg]    = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !name) return;
    setStatus("loading");
    try {
      const res  = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMsg(data.message || "");
        setEmail(""); setName("");
      } else {
        setStatus("error");
        setMsg(data.error || "Error, intenta de nuevo.");
      }
    } catch {
      setStatus("error");
      setMsg("Error de conexión.");
    }
  }

  const trusts = [
    { icon: "🔒", text: t("trust1") },
    { icon: "⚡", text: t("trust2") },
    { icon: "🚫", text: t("trust3") },
    { icon: "🌎", text: t("trust4") },
  ];

  return (
    <section id="waitlist" style={{
      padding: "clamp(60px, 8vw, 100px) 20px",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: 700, height: 400,
        background: "radial-gradient(ellipse, rgba(108,99,255,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 640, margin: "0 auto",
        position: "relative", zIndex: 1, textAlign: "center",
      }}>
        {/* Badge */}
        <span className="badge" style={{
          background: "rgba(0,196,140,0.1)", border: "1px solid rgba(0,196,140,0.25)",
          color: "#00C48C", marginBottom: 24, display: "inline-flex",
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: "50%", background: "#00C48C",
            display: "inline-block", animation: "wlPulse 2s infinite",
          }} />
          {t("badge")}
        </span>

        <h2 style={{
          fontFamily: "var(--font-outfit), sans-serif",
          fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800,
          letterSpacing: "clamp(-1px, -0.03em, -1.5px)", lineHeight: 1.15, marginBottom: 18,
        }}>{t("headline")}</h2>

        <p style={{
          color: "#8B8FA8", fontSize: "clamp(15px, 1.6vw, 18px)",
          lineHeight: 1.7, marginBottom: 36,
        }}>
          {t("subheadlinePre")}{" "}
          <strong style={{ color: "#F0F0FF" }}>{t("count")}</strong>{" "}
          {t("subheadlineMid")}{" "}
          <strong style={{ color: "#FF6B35" }}>{t("offer")}</strong>
          {t("subheadlinePost")}
        </p>

        {/* Form / Success */}
        {status === "success" ? (
          <div style={{
            background: "rgba(0,196,140,0.08)", border: "1px solid rgba(0,196,140,0.3)",
            borderRadius: 16, padding: "clamp(24px, 4vw, 36px) 24px", color: "#00C48C",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
            <div style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: "clamp(20px, 2.5vw, 24px)", fontWeight: 700, marginBottom: 8,
            }}>{t("successTitle")}</div>
            <p style={{ color: "#8B8FA8", fontSize: 15 }}>{msg}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 14 }}>
              <input
                type="text" placeholder={t("namePlaceholder")}
                value={name} onChange={(e) => setName(e.target.value)} required
                style={{
                  background: "#16162A", border: "1px solid #2A2A45",
                  borderRadius: 10, padding: "13px 16px",
                  color: "#F0F0FF", fontSize: 15, outline: "none",
                  transition: "border-color 0.2s", width: "100%",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#6C63FF")}
                onBlur={(e)  => (e.target.style.borderColor = "#2A2A45")}
              />
              <div className="wl-email-row">
                <input
                  type="email" placeholder={t("emailPlaceholder")}
                  value={email} onChange={(e) => setEmail(e.target.value)} required
                  style={{
                    flex: 1, minWidth: 0,
                    background: "#16162A", border: "1px solid #2A2A45",
                    borderRadius: 10, padding: "13px 16px",
                    color: "#F0F0FF", fontSize: 15, outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#6C63FF")}
                  onBlur={(e)  => (e.target.style.borderColor = "#2A2A45")}
                />
                <button type="submit" className="btn-primary wl-submit-btn" disabled={status === "loading"}>
                  {status === "loading" ? t("loadingBtn") : t("submitBtn")}
                </button>
              </div>
            </div>

            {status === "error" && (
              <p style={{ color: "#FF4757", fontSize: 13, textAlign: "center", marginBottom: 8 }}>{msg}</p>
            )}
            <p style={{ color: "#8B8FA8", fontSize: 12 }}>
              No spam. No credit card. Cancel anytime.
            </p>
          </form>
        )}

        {/* Trust badges */}
        <div className="trust-badges">
          {trusts.map((b) => (
            <div key={b.text} style={{ display: "flex", alignItems: "center", gap: 6, color: "#8B8FA8", fontSize: 13 }}>
              <span>{b.icon}</span><span>{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes wlPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.3); }
        }
        .wl-email-row {
          display: flex; gap: 10px; flex-wrap: wrap;
        }
        .wl-email-row input { min-width: 180px; }
        .wl-submit-btn { white-space: nowrap; }
        .trust-badges {
          display: flex; justify-content: center; gap: 20px;
          margin-top: 40px; flex-wrap: wrap;
        }
        @media (max-width: 480px) {
          .wl-email-row { flex-direction: column; }
          .wl-email-row input { min-width: 0; }
          .wl-submit-btn { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
