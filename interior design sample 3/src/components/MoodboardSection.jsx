import { useState } from "react";
import { ArrowRight, Check, Palette, Sparkles } from "lucide-react";
import { MOODBOARDS } from "../data/studioData";

export default function MoodboardSection({ selectedStyle, onChooseStyle }) {
  const [activeId, setActiveId] = useState(MOODBOARDS[0].id);
  const current = MOODBOARDS.find((m) => m.id === activeId) || MOODBOARDS[0];
  const isChosen = selectedStyle === current.name;

  return (
    <section id="moodboard" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] border border-[#231A15]/15 bg-[#231A15] p-6 text-[#FAF6F0] shadow-2xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A36E]">
                <Palette className="h-3.5 w-3.5" />
                Interactive Style &amp; Material Moodboard
              </span>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                Pick the Aesthetic That Feels Like Home
              </h2>
            </div>

            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Choose interior design aesthetic"
            >
              {MOODBOARDS.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(item.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#C9A36E] text-[#231A15]"
                        : "border border-white/15 bg-white/5 text-white/80 hover:border-[#C9A36E]"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid gap-7 lg:grid-cols-12 lg:items-center">
            <div className="overflow-hidden rounded-3xl border border-white/12 lg:col-span-7">
              <img
                src={current.image}
                alt={`${current.name} interior moodboard`}
                className="aspect-[16/10] w-full object-cover transition-all duration-500"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#A85538] px-3 py-1 text-[11px] font-semibold text-white">
                  <Sparkles className="h-3 w-3" />
                  {current.tag}
                </span>

                <h3 className="mt-3 text-3xl font-semibold text-white">
                  {current.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#C9A36E]">
                  Ideal for: {current.idealFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {current.summary}
                </p>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    Signature Material &amp; Color Palette
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {current.swatches.map((swatch) => (
                      <div
                        key={swatch.name}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                      >
                        <span
                          className="h-6 w-6 shrink-0 rounded-full border border-white/25 shadow-inner"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-xs font-medium text-white/90">
                          {swatch.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onChooseStyle(current.name)}
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold transition-all ${
                  isChosen
                    ? "bg-emerald-500 text-white"
                    : "bg-[#C9A36E] text-[#231A15] hover:bg-[#d8b786]"
                }`}
              >
                {isChosen ? (
                  <>
                    <Check className="h-4 w-4" />
                    Selected — Book This Style
                  </>
                ) : (
                  <>
                    <span>Design My Home in {current.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
