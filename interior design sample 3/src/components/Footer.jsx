import { Compass, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG, buildWhatsAppUrl } from "../data/studioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <>
      <footer className="border-t border-[#231A15]/15 bg-[#1B130F] text-[#FAF6F0]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A36E]/40 bg-white/10 text-[#C9A36E]">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold">
                {STUDIO_CONFIG.name}
              </p>
              <p className="text-xs text-white/65">
                {STUDIO_CONFIG.edition} • {STUDIO_CONFIG.displayPhone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-white/75">
            <a href="#moodboard" className="hover:text-white">
              Style Finder
            </a>
            <a href="#portfolio" className="hover:text-white">
              Portfolio
            </a>
            <a href="#estimator" className="hover:text-white">
              Budget &amp; EMI
            </a>
            <a href="#team" className="hover:text-white">
              Architects
            </a>
            <a href="#consultation" className="hover:text-white">
              Book Visit
            </a>
          </div>

          <p className="text-xs text-white/50">
            © {CURRENT_YEAR} {STUDIO_CONFIG.name}. Flagship Demo.
          </p>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl(
          `Hi ${STUDIO_CONFIG.name}, I would like to discuss an interior design project.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Forma Bespoke on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition-transform hover:scale-105 hover:bg-emerald-700"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
