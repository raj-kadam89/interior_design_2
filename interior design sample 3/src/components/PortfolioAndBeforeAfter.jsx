import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  buildWhatsAppUrl,
} from "../data/studioData";

export default function PortfolioAndBeforeAfter() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [sliderPos, setSliderPos] = useState(50);

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <>
      <section id="portfolio" className="border-t border-[#231A15]/10 bg-white/80 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
                Selected Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
                Signature Residences &amp; Studios
              </h2>
            </div>

            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Filter interior projects"
            >
              {PORTFOLIO_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#231A15] text-[#FAF6F0]"
                        : "border border-[#231A15]/15 bg-[#FAF6F0] text-[#5E5047] hover:border-[#A85538]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-3xl border border-[#231A15]/10 bg-[#FAF6F0] transition-all hover:border-[#A85538]/60"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="block w-full cursor-pointer text-left"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.location}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#231A15]/85 px-3 py-1 text-[11px] font-semibold text-[#C9A36E] backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-semibold text-[#231A15]">
                          {project.title}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#5E5047]">
                          <MapPin className="h-3.5 w-3.5 text-[#A85538]" />
                          {project.location} • {project.area}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#231A15]/15 text-[#231A15] transition-colors group-hover:border-[#231A15] group-hover:bg-[#231A15] group-hover:text-[#FAF6F0]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#231A15]/8 pt-3 text-xs text-[#5E5047]">
                      <span>{project.timeline}</span>
                      <span className="font-semibold text-[#A85538]">
                        {project.budgetTier}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Transformation */}
      <section className="border-t border-[#231A15]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
                Bare Shell to Bespoke
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
                Slide to Witness a 14-Week Turnkey Transformation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E5047]">
                From raw RCC builder handover to travertine stone, fluted Burma teak, and layered architectural lighting — delivered without contractor headaches.
              </p>
              <a
                href="#consultation"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#231A15] px-6 py-3 text-sm font-semibold text-[#FAF6F0] hover:bg-[#3A2C24]"
              >
                <Sparkles className="h-4 w-4 text-[#C9A36E]" />
                <span>Plan My Home Transformation</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="relative select-none overflow-hidden rounded-3xl border border-[#231A15]/15 bg-[#231A15] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
                  alt="Completed luxury travertine living room interior"
                  className="aspect-[16/10] w-full object-cover"
                  draggable={false}
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
                    alt="Bare shell apartment before interior execution"
                    className="aspect-[16/10] h-full w-full object-cover grayscale-[40%] brightness-90"
                    draggable={false}
                  />
                </div>

                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#231A15]/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Before • Bare Shell
                </span>
                <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#C9A36E] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#231A15]">
                  After • Turnkey
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#C9A36E]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#231A15] bg-[#C9A36E] text-[#231A15] shadow-lg">
                    <ArrowLeftRight className="h-4 w-4" />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Drag to compare bare shell and completed interior"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#5E5047]">
                Drag left or right to compare Bare Shell vs Turnkey Handover
              </p>
            </div>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="flagship-project-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#231A15]/15 bg-[#FAF6F0] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF6F0]/90 text-[#231A15] hover:bg-[#231A15] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="min-h-[260px] bg-[#EFE8DD]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A85538]">
                  {selectedProject.category} • {selectedProject.location}
                </p>
                <h3
                  id="flagship-project-title"
                  className="mt-2 text-3xl font-semibold text-[#231A15]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5047]">
                  {selectedProject.summary}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-[#231A15]/10 pt-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#5E5047]">Area</dt>
                    <dd className="font-semibold text-[#231A15]">{selectedProject.area}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#5E5047]">Timeline</dt>
                    <dd className="font-semibold text-[#231A15]">{selectedProject.timeline}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#5E5047]">Budget Range</dt>
                    <dd className="font-semibold text-[#A85538]">{selectedProject.budgetTier}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#5E5047]">Materials</dt>
                    <dd className="text-right font-medium text-[#231A15]">
                      {selectedProject.materials}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Forma Bespoke, I loved "${selectedProject.title}" (${selectedProject.location}) and would like a similar interior design quote.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Similar Quote on WhatsApp
                </a>
                <a
                  href="#estimator"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center rounded-full border border-[#231A15]/20 py-2.5 text-xs font-semibold text-[#231A15] hover:border-[#A85538]"
                >
                  Calculate My Home Budget
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
