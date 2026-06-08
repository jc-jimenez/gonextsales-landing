"use client";

import { useTranslations } from "next-intl";

const plansMeta = [
  { id: "free",        price: "$0",   color: "#8B8FA8", border: "rgba(139,143,168,0.2)",  highlight: false, ctaStyle: "ghost"   },
  { id: "emprendedor", price: "$29",  color: "#6C63FF", border: "rgba(108,99,255,0.3)",   highlight: false, ctaStyle: "ghost"   },
  { id: "pyme",        price: "$79",  color: "#FF6B35", border: "rgba(255,107,53,0.5)",   highlight: true,  ctaStyle: "primary" },
  { id: "corporativo", price: "$199", color: "#00D4FF", border: "rgba(0,212,255,0.25)",   highlight: false, ctaStyle: "ghost"   },
];

export default function Pricing() {
  const t = useTranslations("pricing");

  return (
    <section id="precios" style={{
      padding: "clamp(60px, 8vw, 100px) 20px",
      background: "#16162A", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 700, height: 400,
        background: "radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 64px)" }}>
          <span className="badge" style={{
            background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.25)",
            color: "#FF6B35", marginBottom: 16,
          }}>{t("badge")}</span>
          <h2 style={{
            fontFamily: "var(--font-outfit), sans-serif",
            fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800,
            letterSpacing: "clamp(-1px, -0.03em, -1.5px)", lineHeight: 1.15, marginBottom: 14,
          }}>
            {t("headline")}{" "}
            <span className="text-gradient-orange">{t("headlineAccent")}</span>
          </h2>
          <p style={{ color: "#8B8FA8", fontSize: "clamp(15px, 1.6vw, 18px)", maxWidth: 460, margin: "0 auto" }}>
            {t("subheadline")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="pricing-grid">
          {plansMeta.map((plan) => {
            const planT = t.raw(`plans.${plan.id}`) as Record<string, string>;
            const features = t.raw(`features.${plan.id}`) as string[];

            return (
              <div key={plan.id} style={{
                background: "#0D0D1A",
                border: `1px solid ${plan.border}`,
                borderRadius: 20, padding: "clamp(20px, 3vw, 28px)",
                position: "relative",
                transform: plan.highlight ? "scale(1.02)" : "scale(1)",
                boxShadow: plan.highlight ? "0 0 60px rgba(255,107,53,0.18)" : "none",
                transition: "transform 0.25s, box-shadow 0.25s",
              }}>

                {/* Popular badge */}
                {plan.highlight && (
                  <div style={{
                    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                    background: "linear-gradient(90deg, #FF6B35, #FF9460)",
                    color: "#fff", fontSize: 11, fontWeight: 800,
                    padding: "4px 14px", borderRadius: 999, letterSpacing: "0.08em",
                    whiteSpace: "nowrap",
                  }}>{t("popular")}</div>
                )}

                <div style={{ fontSize: 12, fontWeight: 700, color: plan.color, letterSpacing: "0.1em", marginBottom: 14 }}>
                  {planT.name}
                </div>

                <div style={{ marginBottom: 8 }}>
                  <span style={{
                    fontFamily: "var(--font-outfit), sans-serif",
                    fontSize: "clamp(36px, 4vw, 44px)", fontWeight: 800,
                    color: "#F0F0FF", letterSpacing: "-2px", lineHeight: 1,
                  }}>{plan.price}</span>
                  <span style={{ color: "#8B8FA8", fontSize: 13, marginLeft: 6 }}>{planT.period}</span>
                </div>

                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)",
                  color: "#6C63FF", fontSize: 12, fontWeight: 600,
                  padding: "3px 10px", borderRadius: 999, marginBottom: 14,
                }}>⚡ {planT.credits}</div>

                <p style={{ color: "#8B8FA8", fontSize: 13, marginBottom: 20 }}>{planT.desc}</p>

                <div style={{ height: 1, background: "#1E1E35", marginBottom: 18 }} />

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9, marginBottom: 24 }}>
                  {features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#C4C7D6" }}>
                      <span style={{ color: plan.color, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#waitlist"
                  className={plan.ctaStyle === "primary" ? "btn-primary" : "btn-ghost"}
                  style={{ width: "100%", justifyContent: "center" }}
                >{planT.cta}</a>
              </div>
            );
          })}
        </div>

        {/* Credits note */}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p style={{ color: "#8B8FA8", fontSize: "clamp(12px, 1.3vw, 14px)" }}>
            {t("creditsNote")}{" "}
            <span style={{ color: "#6C63FF", fontWeight: 600 }}>{t("creditsPrice")}</span>
          </p>
        </div>
      </div>

      <style>{`
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          align-items: start;
        }
        @media (max-width: 1100px) {
          .pricing-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .pricing-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
