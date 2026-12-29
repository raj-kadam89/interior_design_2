import { useState } from "react";
import { Calculator, Compass, Globe, Menu, Phone, X } from "lucide-react";
import { STUDIO_CONFIG, UI_COPY } from "../data/studioData";

export default function Navbar({ lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const navLinks = [
    { href: "#moodboard", label: t.navMoodboard },
    { href: "#portfolio", label: t.navPortfolio },
    { href: "#estimator", label: t.navEstimator },
    { href: "#team", label: t.navTeam },
    { href: "#consultation", label: t.navConsult },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#231A15]/10 bg-[#FAF6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#231A15] text-[#C9A36E] transition-transform group-hover:scale-105">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-2xl font-semibold tracking-tight text-[#231A15]">
              {STUDIO_CONFIG.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A85538]">
              Interior Architecture
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5E5047] transition-colors hover:text-[#231A15]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#231A15]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#231A15] transition-colors hover:border-[#A85538]"
            aria-label="Switch language between English and Hindi"
          >
            <Globe className="h-3.5 w-3.5 text-[#A85538]" />
            <span>{lang === "en" ? "हिंदी" : "EN"}</span>
          </button>

          <a
            href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-[#231A15] hover:bg-[#EFE8DD]"
          >
            <Phone className="h-4 w-4 text-[#A85538]" />
            <span>{STUDIO_CONFIG.rawPhone}</span>
          </a>

          <a
            href="#estimator"
            className="inline-flex items-center gap-2 rounded-full bg-[#231A15] px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#3A2C24]"
          >
            <Calculator className="h-4 w-4 text-[#C9A36E]" />
            <span>{t.ctaEstimate}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-[#231A15]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#231A15]"
          >
            <Globe className="h-3.5 w-3.5 text-[#A85538]" />
            {lang === "en" ? "हिंदी" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#231A15]/15 text-[#231A15]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#231A15]/10 bg-[#FAF6F0] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#231A15] hover:bg-[#EFE8DD]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#231A15]/10 pt-3">
              <a
                href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#231A15]/20 py-2.5 text-sm font-medium text-[#231A15]"
              >
                <Phone className="h-4 w-4 text-[#A85538]" />
                Call
              </a>
              <a
                href="#estimator"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#231A15] py-2.5 text-sm font-semibold text-[#FAF6F0]"
              >
                {t.ctaEstimate}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
