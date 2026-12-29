import { ArrowRight, Award, Calculator, ShieldCheck, Sparkles, Star } from "lucide-react";
import { PARTNER_BRANDS, STUDIO_CONFIG, UI_COPY } from "../data/studioData";

export default function Hero({ lang }) {
  const t = UI_COPY[lang];

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#A85538]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A85538]/30 bg-[#EFE8DD] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A85538]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.heroBadge} • {STUDIO_CONFIG.cities}</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.04] tracking-tight text-[#231A15] sm:text-5xl lg:text-[3.65rem]">
              {t.heroTitle1}{" "}
              <span className="italic font-medium text-[#A85538]">
                {t.heroTitleAccent}
              </span>{" "}
              {t.heroTitle2}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E5047] sm:text-lg">
              {t.heroDesc}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#moodboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#231A15] px-6 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-md shadow-[#231A15]/15 transition-colors hover:bg-[#3A2C24]"
              >
                <span>{t.heroPrimary}</span>
                <ArrowRight className="h-4 w-4 text-[#C9A36E]" />
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-full border border-[#231A15]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#231A15] transition-colors hover:border-[#A85538] hover:bg-[#EFE8DD]"
              >
                <Calculator className="h-4 w-4 text-[#A85538]" />
                <span>{t.heroSecondary}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#231A15]/10 pt-6 text-xs text-[#5E5047]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#A85538] text-[#A85538]" />
                <strong className="font-semibold text-[#231A15]">
                  {STUDIO_CONFIG.projectsDelivered} Spaces
                </strong>{" "}
                ({STUDIO_CONFIG.rating}★ rated)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#A85538]" />
                {STUDIO_CONFIG.warranty} Written Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#A85538]" />
                COA Registered Architects
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#231A15]/12 bg-[#EFE8DD] shadow-xl shadow-[#231A15]/10">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85"
                alt="Forma Bespoke flagship travertine and teak luxury residence"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-[#FAF6F0]/94 px-4 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A85538]">
                    Complimentary First Visit
                  </p>
                  <p className="text-sm font-medium text-[#231A15]">
                    3D Concept + Physical Material Board
                  </p>
                </div>
                <a
                  href="#consultation"
                  className="shrink-0 rounded-full bg-[#231A15] px-4 py-2 text-xs font-semibold text-[#FAF6F0] hover:bg-[#3A2C24]"
                >
                  Book Pass
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Material & Hardware Partner Strip */}
        <div className="mt-12 rounded-2xl border border-[#231A15]/10 bg-white/80 px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A85538]">
              Genuine Material Partners
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#5E5047]">
              {PARTNER_BRANDS.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
