import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { FAQS, REVIEWS } from "../data/studioData";

export default function FaqAndReviews() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="border-t border-[#231A15]/10 bg-white/85 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
              Homeowner Stories
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
              Crafted Around Real Families
            </h2>

            <div className="mt-6 space-y-4">
              {REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="rounded-2xl border border-[#231A15]/10 bg-[#FAF6F0] p-5"
                >
                  <div
                    className="flex items-center gap-0.5 text-[#A85538]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5047]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#231A15]/8 pt-3 text-xs">
                    <span className="font-semibold text-[#231A15]">
                      {review.name}
                    </span>
                    <span className="font-medium text-[#A85538]">
                      {review.project}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
              Clarity First
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#231A15]/10 bg-[#FAF6F0]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[#231A15] hover:bg-[#EFE8DD]/60"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A85538] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#231A15]/8 px-5 py-3.5 text-sm leading-relaxed text-[#5E5047]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
