"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  const companyLinks = t.raw("companyLinks") as string[];
  const legalLinks   = t.raw("legalLinks")   as string[];

  return (
    <footer style={{ background: "#0D0D1A", borderTop: "1px solid #1E1E35", padding: "clamp(36px, 5vw, 56px) 20px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: 28 }}>

        {/* Top row */}
        <div className="footer-top">
          {/* Brand */}
          <div style={{ maxWidth: 280 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-outfit), sans-serif",
                fontWeight: 800, fontSize: 10, color: "#fff", letterSpacing: "0.5px",
              }}>GNOS</div>
              <span style={{
                fontFamily: "var(--font-outfit), sans-serif",
                fontWeight: 700, fontSize: 16, color: "#F0F0FF",
              }}>
                GoNext<span style={{ color: "#6C63FF" }}>Sales</span>{" "}
                <span style={{ color: "#FF6B35", fontSize: 12 }}>OS</span>
              </span>
            </div>
            <p style={{ color: "#8B8FA8", fontSize: 13, lineHeight: 1.7 }}>{t("tagline")}</p>
          </div>

          {/* Links */}
          <div className="footer-links">
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 12, letterSpacing: "0.08em" }}>
                {t("product")}
              </div>
              {["GNOS·ADS","GNOS·FLOW","GNOS·CRM","GNOS·CHAT","GNOS·INTEL"].map((item) => (
                <div key={item} style={{ marginBottom: 8 }}>
                  <a href="#modulos" style={{ color: "#8B8FA8", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F0FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8FA8")}
                  >{item}</a>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 12, letterSpacing: "0.08em" }}>
                {t("company")}
              </div>
              {companyLinks.map((item) => (
                <div key={item} style={{ marginBottom: 8 }}>
                  <a href="#" style={{ color: "#8B8FA8", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F0FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8FA8")}
                  >{item}</a>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#F0F0FF", marginBottom: 12, letterSpacing: "0.08em" }}>
                {t("legal")}
              </div>
              {legalLinks.map((item) => (
                <div key={item} style={{ marginBottom: 8 }}>
                  <a href="#" style={{ color: "#8B8FA8", fontSize: 13, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F0FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8FA8")}
                  >{item}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: 1, background: "#1E1E35" }} />

        {/* Bottom */}
        <div className="footer-bottom">
          <p style={{ color: "#8B8FA8", fontSize: 12 }}>{t("copyright")}</p>
          <div className="footer-modules">
            {(["GNOS·ADS","GNOS·FLOW","GNOS·CRM","GNOS·CHAT","GNOS·INTEL"] as const).map((mod, i) => (
              <span key={mod} style={{
                fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
                color: ["#FF6B35","#6C63FF","#00C48C","#00D4FF","#8B8FA8"][i],
              }}>{mod}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-top {
          display: flex; justify-content: space-between;
          align-items: flex-start; gap: 32px; flex-wrap: wrap;
        }
        .footer-links { display: flex; gap: clamp(24px, 4vw, 48px); flex-wrap: wrap; }
        .footer-bottom {
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 12px;
        }
        .footer-modules { display: flex; gap: clamp(10px, 2vw, 16px); flex-wrap: wrap; align-items: center; }
        @media (max-width: 480px) {
          .footer-modules { display: none; }
        }
      `}</style>
    </footer>
  );
}
