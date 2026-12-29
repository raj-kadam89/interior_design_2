import { Check, UserCheck } from "lucide-react";
import { TEAM } from "../data/studioData";

export default function TeamSection({ selectedArchitect, onSelectArchitect }) {
  return (
    <section
      id="team"
      className="border-t border-[#231A15]/10 bg-white/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
              Principal Leadership
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
              Meet Your Architects &amp; Execution Leads
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5E5047]">
            Tap <strong className="text-[#231A15]">Consult with Lead</strong> to request a specific architect directly in your WhatsApp site visit pass.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TEAM.map((member) => {
            const isSelected = selectedArchitect === member.name;
            return (
              <div
                key={member.id}
                className={`group overflow-hidden rounded-3xl border transition-all ${
                  isSelected
                    ? "border-[#231A15] bg-[#EFE8DD] ring-1 ring-[#231A15]/25"
                    : "border-[#231A15]/10 bg-[#FAF6F0] hover:border-[#A85538]"
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A85538]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-[#231A15]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5E5047]">
                    {member.credentials}
                  </p>
                  <p className="mt-2.5 text-sm text-[#5E5047]">{member.specialty}</p>

                  <button
                    type="button"
                    onClick={() => onSelectArchitect(member.name)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-[#231A15] text-[#FAF6F0] hover:bg-[#3A2C24]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" />
                        Selected for Consultation
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4 text-[#C9A36E]" />
                        Consult with {member.name.split(" ").slice(-1)[0]}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
