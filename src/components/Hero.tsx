"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", paddingTop: 80,
      }}
      className="bg-grid"
    >
      {/* Glow orbs */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%",
        width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 900, margin: "0 auto",
        padding: "clamp(48px, 8vw, 80px) 20px",
        textAlign: "center", position: "relative", zIndex: 1,
        width: "100%",
      }}>

        {/* Badge */}
        <div className="fade-up" style={{ marginBottom: 24 }}>
          <span className="badge" style={{
            background: "rgba(108,99,255,0.12)",
            border: "1px solid rgba(108,99,255,0.3)", color: "#6C63FF",
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: "50%", background: "#6C63FF",
              display: "inline-block", animation: "heroPulse 2s infinite",
            }} />
            {t("badge")}
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up-delay1" style={{
          fontFamily: "var(--font-outfit), sans-serif",
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: 800, lineHeight: 1.1,
          letterSpacing: "clamp(-1px, -0.03em, -2px)",
          marginBottom: 20,
        }}>
          {t("headline1")}<br />
          {t("headline2")}{" "}
          <span className="text-gradient">{t("headlineAccent")}</span>
        </h1>

        {/* Subheadline */}
        <p className="fade-up-delay2" style={{
          fontSize: "clamp(15px, 2vw, 19px)", color: "#8B8FA8",
          lineHeight: 1.75, maxWidth: 620, margin: "0 auto 36px",
        }}>
          {t("subheadlinePre")}{" "}
          <strong style={{ color: "#F0F0FF" }}>{t("platforms")}</strong>{" "}
          {t("subheadlinePost")}
        </p>

        {/* CTAs */}
        <div className="fade-up-delay3 hero-ctas">
          <a href="#waitlist" className="btn-primary" style={{ fontSize: "clamp(14px, 1.5vw, 16px)", padding: "clamp(13px, 2vw, 16px) clamp(20px, 3vw, 32px)" }}>
            {t("ctaPrimary")}
          </a>
          <a href="#modulos" className="btn-ghost" style={{ fontSize: "clamp(14px, 1.5vw, 16px)", padding: "clamp(13px, 2vw, 16px) clamp(20px, 3vw, 32px)" }}>
            {t("ctaSecondary")}
          </a>
        </div>

        {/* Stats */}
        <div className="fade-up-delay4 hero-stats">
          {([
            [t("stat1Value"), t("stat1Label")],
            [t("stat2Value"), t("stat2Label")],
            [t("stat3Value"), t("stat3Label")],
          ] as [string, string][]).map(([value, label]) => (
            <div key={value} style={{ textAlign: "center", flex: "1 1 120px" }}>
              <div style={{
                fontFamily: "var(--font-outfit), sans-serif",
                fontSize: "clamp(22px, 3vw, 28px)",
                fontWeight: 800, color: "#6C63FF", lineHeight: 1,
              }}>{value}</div>
              <div style={{ fontSize: "clamp(11px, 1.2vw, 13px)", color: "#8B8FA8", marginTop: 4 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
        background: "linear-gradient(to bottom, transparent, #0D0D1A)",
        pointerEvents: "none",
      }} />

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.3); }
        }
        .hero-ctas {
          display: flex; gap: 14px; justify-content: center;
          flex-wrap: wrap; margin-bottom: 56px;
        }
        .hero-stats {
          display: flex; align-items: center; justify-content: center;
          gap: clamp(20px, 4vw, 40px); flex-wrap: wrap;
        }
        @media (max-width: 480px) {
          .hero-ctas a { width: 100%; justify-content: center; }
          .hero-stats { gap: 24px; }
        }
      `}</style>
    </section>
  );
}
