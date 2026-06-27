import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portal · GoNextSales",
  description: "Accede a los sistemas GoNextSales OS y RCP.ai",
};

const PRODUCTS = [
  {
    id: "gnos",
    icon: "⬡",
    name: "GoNextSales OS",
    tag: "Revenue OS",
    tagColor: "#6C63FF",
    description:
      "Sistema operativo de ventas con IA. Gestiona campañas, CRM, chat y prospectos desde un solo lugar.",
    features: ["GNOS·ADS", "GNOS·CRM", "GNOS·CHAT", "GNOS·INTEL", "GNOS·FLOW"],
    cta: "Entrar a GNOS →",
    href: "https://app.gonextsales.com",
    gradient: "linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)",
    border: "rgba(108,99,255,0.35)",
    glow: "rgba(108,99,255,0.12)",
    external: true,
  },
  {
    id: "rcp",
    icon: "✦",
    name: "RCP.ai",
    tag: "Diagnóstico Empresarial",
    tagColor: "#10b981",
    description:
      "Plataforma de diagnóstico empresarial con IA. Entrevistas, análisis, Brief de Cierre y plan de ejecución en 5–7 días.",
    features: ["Módulos M1–M7", "Brief de Cierre", "Suite 8.x", "Nova IA", "Planes 90d/1a/3a"],
    cta: "Entrar a RCP.ai →",
    href: "https://rcp.gonextsales.com",
    gradient: "linear-gradient(135deg, #10b981 0%, #6366f1 100%)",
    border: "rgba(16,185,129,0.35)",
    glow: "rgba(16,185,129,0.10)",
    external: true,
  },
];

export default function PortalPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D0D1A",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "var(--font-inter), system-ui, sans-serif",
    }}>

      {/* Back to home */}
      <Link href="/" style={{
        position: "absolute", top: 24, left: 24,
        display: "flex", alignItems: "center", gap: 6,
        color: "#8B8FA8", fontSize: 13, textDecoration: "none",
        transition: "color 0.2s",
      }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F0FF")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8FA8")}
      >
        ← Inicio
      </Link>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)",
          borderRadius: 20, padding: "5px 14px", marginBottom: 20,
        }}>
          <div style={{
            width: 20, height: 20, borderRadius: 5,
            background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 9, fontWeight: 900, color: "#fff",
            fontFamily: "var(--font-outfit), sans-serif",
          }}>GN</div>
          <span style={{ fontSize: 12, color: "#6C63FF", fontWeight: 600, letterSpacing: "0.5px" }}>
            GoNextSales · Portal
          </span>
        </div>

        <h1 style={{
          fontFamily: "var(--font-outfit), sans-serif",
          fontSize: "clamp(28px, 5vw, 42px)",
          fontWeight: 800,
          color: "#F0F0FF",
          letterSpacing: "-0.5px",
          margin: "0 0 12px",
          lineHeight: 1.2,
        }}>
          ¿Qué sistema vas a usar hoy?
        </h1>

        <p style={{
          fontSize: 16, color: "#8B8FA8", margin: 0, maxWidth: 440, lineHeight: 1.6,
        }}>
          Selecciona el sistema al que quieres acceder. Cada uno tiene su propio login y espacio de trabajo.
        </p>
      </div>

      {/* Product cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 20,
        width: "100%",
        maxWidth: 760,
      }}>
        {PRODUCTS.map((p) => (
          <a
            key={p.id}
            href={p.href}
            target={p.external ? "_blank" : undefined}
            rel={p.external ? "noopener noreferrer" : undefined}
            style={{
              background: `radial-gradient(ellipse at top left, ${p.glow}, transparent 60%), #16162A`,
              border: `1px solid ${p.border}`,
              borderRadius: 20,
              padding: "28px 28px 24px",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: 0,
              transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = "translateY(-4px)";
              el.style.boxShadow = `0 20px 40px ${p.glow.replace("0.10", "0.25").replace("0.12", "0.28")}`;
              el.style.borderColor = p.border.replace("0.35", "0.6");
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
              el.style.borderColor = p.border;
            }}
          >
            {/* Icon + tag */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: p.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, flexShrink: 0,
                boxShadow: `0 8px 20px ${p.glow.replace("0.10", "0.4").replace("0.12", "0.4")}`,
              }}>
                {p.icon}
              </div>
              <span style={{
                fontSize: 10, fontWeight: 700, letterSpacing: "0.6px",
                textTransform: "uppercase",
                color: p.tagColor,
                background: `${p.tagColor}18`,
                border: `1px solid ${p.tagColor}40`,
                borderRadius: 20, padding: "3px 10px",
              }}>
                {p.tag}
              </span>
            </div>

            {/* Name + description */}
            <h2 style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontSize: 22, fontWeight: 800, color: "#F0F0FF",
              margin: "0 0 10px", letterSpacing: "-0.3px",
            }}>
              {p.name}
            </h2>
            <p style={{
              fontSize: 14, color: "#8B8FA8", lineHeight: 1.6,
              margin: "0 0 20px",
            }}>
              {p.description}
            </p>

            {/* Features */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 28 }}>
              {p.features.map((f) => (
                <span key={f} style={{
                  fontSize: 11, fontWeight: 600, color: "#6B7280",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 6, padding: "3px 8px",
                }}>
                  {f}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: "12px 20px", borderRadius: 12,
              background: p.gradient,
              color: "#fff", fontSize: 14, fontWeight: 700,
              letterSpacing: "0.2px",
              boxShadow: `0 4px 16px ${p.glow.replace("0.10", "0.35").replace("0.12", "0.35")}`,
            }}>
              {p.cta}
            </div>
          </a>
        ))}
      </div>

      {/* Footer note */}
      <p style={{
        marginTop: 48, fontSize: 12, color: "#3D3D5C", textAlign: "center",
      }}>
        GoNextSales © 2026 · Todos los sistemas requieren cuenta activa
      </p>

    </div>
  );
}
