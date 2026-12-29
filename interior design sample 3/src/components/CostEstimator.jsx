import { useMemo, useState } from "react";
import { Calculator, Check, MessageCircle, Sparkles } from "lucide-react";
import {
  ESTIMATOR_SCOPES,
  ESTIMATOR_SPACES,
  ESTIMATOR_TIERS,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
} from "../data/studioData";

export default function CostEstimator({ selectedStyle }) {
  const [spaceId, setSpaceId] = useState("3bhk");
  const [carpetSqft, setCarpetSqft] = useState(1450);
  const [tierId, setTierId] = useState("signature");
  const [selectedScopes, setSelectedScopes] = useState([
    "kitchen",
    "wardrobes",
    "ceiling",
    "living",
  ]);

  const activeSpace =
    ESTIMATOR_SPACES.find((s) => s.id === spaceId) || ESTIMATOR_SPACES[1];
  const activeTier =
    ESTIMATOR_TIERS.find((t) => t.id === tierId) || ESTIMATOR_TIERS[1];

  const handleSelectSpace = (space) => {
    setSpaceId(space.id);
    setCarpetSqft(space.defaultSqft);
  };

  const toggleScope = (id) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const scopeWeight = ESTIMATOR_SCOPES.filter((s) =>
      selectedScopes.includes(s.id)
    ).reduce((sum, s) => sum + s.factor, 0);
    const effectiveFactor = Math.max(0.35, Math.min(1.0, scopeWeight + 0.22));
    const baseRupees = carpetSqft * activeTier.ratePerSqft * effectiveFactor;
    const lowLakhs = Math.max(3.5, Math.round((baseRupees * 0.9) / 50000) / 2);
    const highLakhs = Math.round((baseRupees * 1.12) / 50000) / 2;
    const monthlyEmi = Math.round((baseRupees * 0.8) / 24);
    return { lowLakhs, highLakhs, monthlyEmi };
  }, [carpetSqft, activeTier, selectedScopes]);

  const handleSendQuote = () => {
    const scopeNames = ESTIMATOR_SCOPES.filter((s) =>
      selectedScopes.includes(s.id)
    ).map((s) => s.label);

    const lines = [
      `Hello *${STUDIO_CONFIG.name}*! I calculated my interior estimate online.`,
      "",
      `*Property:* ${activeSpace.label} (~${carpetSqft} sq.ft)`,
      `*Finish Tier:* ${activeTier.label}`,
      selectedStyle ? `*Preferred Style:* ${selectedStyle}` : null,
      `*Scope:* ${scopeNames.length > 0 ? scopeNames.join(", ") : "Full Home"}`,
      `*Estimated Budget:* ₹${estimate.lowLakhs}L – ₹${estimate.highLakhs}L`,
      `*Approx 24-Mo EMI:* ₹${estimate.monthlyEmi.toLocaleString("en-IN")}/month`,
      "",
      `Please share a detailed item-wise BOQ & book a free consultation. Thank you!`,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="estimator"
      className="border-t border-[#231A15]/10 bg-[#EFE8DD]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
            <Calculator className="h-3.5 w-3.5" />
            Smart Sq.Ft Budget &amp; EMI Estimator
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
            Plan Your Budget &amp; Monthly EMI Transparently
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 rounded-3xl border border-[#231A15]/12 bg-white p-6 shadow-xs sm:p-7 lg:col-span-7">
            {/* Property */}
            <div>
              <span className="block text-sm font-semibold text-[#231A15]">
                1. Property Type
              </span>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ESTIMATOR_SPACES.map((space) => {
                  const active = space.id === spaceId;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => handleSelectSpace(space)}
                      className={`rounded-2xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#231A15] bg-[#231A15] text-[#FAF6F0]"
                          : "border-[#231A15]/12 bg-[#FAF6F0] text-[#231A15] hover:border-[#A85538]"
                      }`}
                    >
                      {space.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Carpet Area Slider */}
            <div className="border-t border-[#231A15]/10 pt-5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="carpet-slider"
                  className="text-sm font-semibold text-[#231A15]"
                >
                  2. Approximate Carpet Area
                </label>
                <span className="rounded-full bg-[#EFE8DD] px-3 py-1 text-xs font-bold text-[#A85538]">
                  {carpetSqft.toLocaleString("en-IN")} sq.ft
                </span>
              </div>
              <input
                id="carpet-slider"
                type="range"
                min={600}
                max={4500}
                step={50}
                value={carpetSqft}
                onChange={(e) => setCarpetSqft(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#A85538]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#5E5047]">
                <span>600 sq.ft</span>
                <span>2,500 sq.ft</span>
                <span>4,500 sq.ft</span>
              </div>
            </div>

            {/* Finish Tier */}
            <div className="border-t border-[#231A15]/10 pt-5">
              <span className="block text-sm font-semibold text-[#231A15]">
                3. Finish &amp; Material Grade
              </span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {ESTIMATOR_TIERS.map((tier) => {
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-[#A85538] bg-[#FAF6F0] ring-1 ring-[#A85538]/30"
                          : "border-[#231A15]/12 bg-white hover:border-[#231A15]/35"
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#231A15]">
                        {tier.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#5E5047]">
                        {tier.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scope */}
            <div className="border-t border-[#231A15]/10 pt-5">
              <span className="block text-sm font-semibold text-[#231A15]">
                4. Areas to Include
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {ESTIMATOR_SCOPES.map((scope) => {
                  const active = selectedScopes.includes(scope.id);
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => toggleScope(scope.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#231A15] bg-[#231A15] text-[#FAF6F0]"
                          : "border-[#231A15]/15 bg-[#FAF6F0] text-[#5E5047] hover:border-[#231A15]"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 text-[#C9A36E]" />}
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Espresso Summary Card */}
          <div className="rounded-3xl border border-[#231A15]/20 bg-[#231A15] p-6 text-[#FAF6F0] shadow-xl sm:p-7 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C9A36E]">
                <Sparkles className="h-3.5 w-3.5" />
                Live Turnkey Estimate
              </span>
              <span className="text-xs text-white/70">{activeSpace.weeks}</span>
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-white/60">
              Estimated Project Investment
            </p>
            <p className="mt-1 font-display text-5xl font-semibold text-[#C9A36E]">
              ₹{estimate.lowLakhs}L – ₹{estimate.highLakhs}L
            </p>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-xs">
              <span className="text-white/70">Flexible 24-Month EMI Option: </span>
              <strong className="font-semibold text-white">
                ~₹{estimate.monthlyEmi.toLocaleString("en-IN")}/month
              </strong>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-white/12 pt-4 text-sm">
              <div className="flex justify-between text-white/75">
                <span>Property &amp; Area</span>
                <span className="font-semibold text-white">
                  {activeSpace.label} • {carpetSqft} sq.ft
                </span>
              </div>
              <div className="flex justify-between text-white/75">
                <span>Finish Grade</span>
                <span className="font-semibold text-white">{activeTier.label}</span>
              </div>
              <div className="flex justify-between text-white/75">
                <span>Selected Style</span>
                <span className="font-semibold text-[#C9A36E]">
                  {selectedStyle || "Open to Suggestions"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendQuote}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Get Item-Wise BOQ on WhatsApp</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-white/60">
              Direct to Principal Desk ({STUDIO_CONFIG.displayPhone})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
