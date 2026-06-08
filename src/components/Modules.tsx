"use client";

import { useTranslations } from "next-intl";

const modulesMeta = [
  { id: "ads",   icon: "📢", color: "#FF6B35", bg: "rgba(255,107,53,0.08)",   border: "rgba(255,107,53,0.22)",  title: "GNOS·ADS"   },
  { id: "flow",  icon: "⚡", color: "#6C63FF", bg: "rgba(108,99,255,0.08)",  border: "rgba(108,99,255,0.25)",  title: "GNOS·FLOW"  },
  { id: "crm",   icon: "🎯", color: "#00C48C", bg: "rgba(0,196,140,0.08)",   border: "rgba(0,196,140,0.22)",   title: "GNOS·CRM"   },
  { id: "chat",  icon: "💬", color: "#00D4FF", bg: "rgba(0,212,255,0.08)",   border: "rgba(0,212,255,0.22)",   title: "GNOS·CHAT"  },
  { id: "intel", icon: "📊", color: "#8B8FA8", bg: "rgba(139,143,168,0.08)", border: "rgba(139,143,168,0.2)",  title: "GNOS·INTEL" },
];

export default function Modules() {
  const t = useTranslations("modules");

  return (
    <section id="modulos" style={{ padding: "clamp(60px, 8vw, 100px) 20px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 64px)" }}>
          <span className="badge" style={{
            background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.25)",
            color: "#6C63FF", marginBottom: 16,
          }}>{t("badge")}</span>
          <h2 style={{
            fontFamily: "var(--font-outfit), sans-serif",
            fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800,
            letterSpacing: "clamp(-1px, -0.03em, -1.5px)", lineHeight: 1.15, marginBottom: 14,
          }}>
            {t("headline")}{" "}
            <span className="text-gradient">{t("headlineAccent")}</span>
          </h2>
          <p style={{ color: "#8B8FA8", fontSize: "clamp(15px, 1.6vw, 18px)", maxWidth: 520, margin: "0 auto" }}>
            {t("subheadline")}
          </p>
        </div>

        {/* Grid */}
        <div className="modules-grid">
          {modulesMeta.map((mod) => {
            const features = [
              t(`${mod.id}.f1`),
              t(`${mod.id}.f2`),
              t(`${mod.id}.f3`),
            ];
            return (
              <div key={mod.id} className="card" style={{ padding: "clamp(20px, 3vw, 28px)" }}>
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 18 }}>
                  <div style={{
                    width: 50, height: 50, borderRadius: 13,
                    background: mod.bg, border: `1px solid ${mod.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0,
                  }}>{mod.icon}</div>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: mod.color,
                    background: mod.bg, border: `1px solid ${mod.border}`,
                    padding: "3px 10px", borderRadius: 999, letterSpacing: "0.05em",
                    whiteSpace: "nowrap", marginLeft: 8,
                  }}>{t(`${mod.id}.subtitle`)}</span>
                </div>

                <h3 style={{
                  fontFamily: "var(--font-outfit), sans-serif",
                  fontSize: "clamp(18px, 2vw, 22px)", fontWeight: 800,
                  color: mod.color, marginBottom: 10, letterSpacing: "-0.4px",
                }}>{mod.title}</h3>

                <p style={{ color: "#8B8FA8", fontSize: "clamp(13px, 1.2vw, 14px)", lineHeight: 1.7, marginBottom: 18 }}>
                  {t(`${mod.id}.desc`)}
                </p>

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                  {features.map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#C4C7D6" }}>
                      <span style={{ color: mod.color, fontWeight: 700, marginTop: 1, flexShrink: 0 }}>→</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .modules-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .modules-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 580px) {
          .modules-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
