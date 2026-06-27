"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const t       = useTranslations("nav");
  const locale  = useLocale();
  const router  = useRouter();
  const pathname = usePathname();

  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [langOpen,  setLangOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = () => { setLangOpen(false); setMenuOpen(false); };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  function switchLocale(next: string) {
    // Replace /es or /en at the start of pathname
    const newPath = pathname.replace(/^\/(es|en)/, `/${next}`);
    router.push(newPath);
    setLangOpen(false);
  }

  const links = [
    { href: "#modulos",  label: t("modules") },
    { href: "#precios",  label: t("pricing")  },
    { href: "#waitlist", label: t("beta")     },
  ];

  const langs = [
    { code: "es", label: "Español", flag: "🇲🇽" },
    { code: "en", label: "English", flag: "🇺🇸" },
  ];
  const current = langs.find((l) => l.code === locale) ?? langs[0];

  return (
    <>
      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
          background: scrolled ? "rgba(13,13,26,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(108,99,255,0.15)" : "1px solid transparent",
        }}
      >
        <nav style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 20px",
          height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>

          {/* ── Logo ── */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, flexShrink: 0,
              background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-outfit), sans-serif",
              fontWeight: 800, fontSize: 11, color: "#fff", letterSpacing: "0.5px",
            }}>GNOS</div>
            <span style={{
              fontFamily: "var(--font-outfit), sans-serif",
              fontWeight: 700, fontSize: 17, color: "#F0F0FF", letterSpacing: "-0.3px",
              whiteSpace: "nowrap",
            }}>
              GoNext<span style={{ color: "#6C63FF" }}>Sales</span>{" "}
              <span style={{ color: "#FF6B35", fontSize: 13 }}>OS</span>
            </span>
          </a>

          {/* ── Desktop links ── */}
          <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="nav-desktop">
            {links.map((l) => (
              <a key={l.href} href={l.href} style={{
                color: "#8B8FA8", fontSize: 14, fontWeight: 500,
                textDecoration: "none", transition: "color 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F0FF")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#8B8FA8")}
              >{l.label}</a>
            ))}
          </div>

          {/* ── Right: Lang selector + CTA + Burger ── */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

            {/* Lang selector */}
            <div
              style={{ position: "relative" }}
              onClick={(e) => { e.stopPropagation(); setLangOpen(!langOpen); }}
            >
              <button style={{
                display: "flex", alignItems: "center", gap: 6,
                background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)",
                borderRadius: 8, padding: "6px 10px", cursor: "pointer",
                color: "#F0F0FF", fontSize: 13, fontWeight: 600,
                transition: "background 0.2s, border-color 0.2s",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(108,99,255,0.15)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(108,99,255,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(108,99,255,0.08)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(108,99,255,0.2)";
                }}
              >
                <span>{current.flag}</span>
                <span className="lang-label-desktop">{current.code.toUpperCase()}</span>
                <span style={{ color: "#8B8FA8", fontSize: 10, transition: "transform 0.2s", transform: langOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▼</span>
              </button>

              {/* Dropdown */}
              {langOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  background: "#16162A", border: "1px solid #2A2A45",
                  borderRadius: 10, overflow: "hidden", minWidth: 140,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  zIndex: 100,
                }}>
                  {langs.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => switchLocale(lang.code)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        width: "100%", padding: "10px 14px",
                        background: lang.code === locale ? "rgba(108,99,255,0.12)" : "transparent",
                        border: "none", cursor: "pointer", color: "#F0F0FF",
                        fontSize: 14, fontWeight: lang.code === locale ? 700 : 400,
                        transition: "background 0.15s",
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) => { if (lang.code !== locale) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)"; }}
                      onMouseLeave={(e) => { if (lang.code !== locale) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
                    >
                      <span style={{ fontSize: 18 }}>{lang.flag}</span>
                      <span>{lang.label}</span>
                      {lang.code === locale && <span style={{ marginLeft: "auto", color: "#6C63FF", fontSize: 12 }}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Portal link — desktop */}
            <a href={`/${locale}/portal`} className="nav-cta-desktop" style={{
              padding: "9px 16px", fontSize: 13, fontWeight: 600,
              color: "#F0F0FF", textDecoration: "none",
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.25)",
              borderRadius: 8, transition: "all 0.2s",
              display: "inline-flex", alignItems: "center", gap: 6,
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(16,185,129,0.15)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(16,185,129,0.5)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(16,185,129,0.08)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(16,185,129,0.25)";
              }}
            >
              ⬡ Portal
            </a>

            {/* CTA — desktop */}
            <a href="#waitlist" className="btn-primary nav-cta-desktop" style={{ padding: "9px 18px", fontSize: 13 }}>
              {t("cta")}
            </a>

            {/* Burger — mobile */}
            <button
              className="nav-burger"
              onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
              style={{
                background: "none", border: "1px solid rgba(108,99,255,0.3)",
                borderRadius: 8, padding: "7px 9px", cursor: "pointer",
                display: "flex", flexDirection: "column", gap: 4,
              }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: "block", width: 20, height: 2, background: "#F0F0FF", borderRadius: 2,
                  transition: "transform 0.25s, opacity 0.25s",
                  transform: menuOpen
                    ? i === 0 ? "translateY(6px) rotate(45deg)"
                    : i === 2 ? "translateY(-6px) rotate(-45deg)"
                    : "scaleX(0)"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </nav>

        {/* ── Mobile Menu ── */}
        <div style={{
          maxHeight: menuOpen ? 320 : 0,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
          background: "rgba(13,13,26,0.97)",
          backdropFilter: "blur(16px)",
          borderTop: menuOpen ? "1px solid #1E1E35" : "none",
        }}>
          <div style={{ padding: "16px 20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
            {links.map((l) => (
              <a key={l.href} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "#C4C7D6", fontSize: 16, fontWeight: 500,
                  textDecoration: "none", padding: "10px 0",
                  borderBottom: "1px solid #1E1E35",
                }}
              >{l.label}</a>
            ))}
            <a href={`/${locale}/portal`}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#10b981", fontSize: 16, fontWeight: 600,
                textDecoration: "none", padding: "10px 0",
                borderBottom: "1px solid #1E1E35",
                display: "flex", alignItems: "center", gap: 8,
              }}
            >⬡ Portal — Acceder a los sistemas</a>
            <a href="#waitlist" className="btn-primary"
              onClick={() => setMenuOpen(false)}
              style={{ marginTop: 16, justifyContent: "center" }}
            >{t("cta")}</a>
          </div>
        </div>
      </header>

      <style>{`
        .nav-desktop      { display: flex; }
        .nav-cta-desktop  { display: inline-flex; }
        .nav-burger       { display: none; }
        .lang-label-desktop { display: inline; }

        @media (max-width: 768px) {
          .nav-desktop      { display: none !important; }
          .nav-cta-desktop  { display: none !important; }
          .nav-burger       { display: flex !important; }
        }
        @media (max-width: 360px) {
          .lang-label-desktop { display: none; }
        }
      `}</style>
    </>
  );
}
