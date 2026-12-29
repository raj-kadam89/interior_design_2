import { useMemo, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Ticket,
} from "lucide-react";
import {
  QUICK_QUERIES,
  STUDIO_CONFIG,
  TEAM,
  UI_COPY,
  buildWhatsAppUrl,
} from "../data/studioData";

const PROPERTY_TYPES = ["2 BHK", "3 BHK", "4 BHK / Villa", "Office / Commercial"];
const VISIT_MODES = ["Free Site Visit", "Studio Meeting", "3D Video Call"];
const TIME_SLOTS = ["10:30 AM", "12:00 PM", "03:00 PM", "05:00 PM", "06:30 PM"];
const ARCHITECT_OPTIONS = ["Any Principal Architect", ...TEAM.map((m) => m.name)];

function getUpcomingDates(count = 5) {
  const days = [];
  const now = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const shortLabel =
      i === 0
        ? "Today"
        : i === 1
        ? "Tomorrow"
        : d.toLocaleDateString("en-IN", { weekday: "short" });
    const dateLabel = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    const fullLabel = d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    days.push({ iso, shortLabel, dateLabel, fullLabel });
  }
  return days;
}

function buildCalendarUrl({ dateIso, slot, title, details }) {
  const [timePart, meridiem] = slot.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const pad = (n) => String(n).padStart(2, "0");
  const compact = dateIso.replace(/-/g, "");
  const start = `${compact}T${pad(hours)}${pad(minutes)}00`;
  const end = `${compact}T${pad(Math.min(hours + 1, 21))}${pad(minutes)}00`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
    location: STUDIO_CONFIG.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function ConsultationSection({
  lang,
  selectedStyle,
  selectedArchitect,
  onChangeArchitect,
}) {
  const t = UI_COPY[lang];
  const upcomingDates = useMemo(() => getUpcomingDates(5), []);

  const [propertyType, setPropertyType] = useState("3 BHK");
  const [visitMode, setVisitMode] = useState("Free Site Visit");
  const [selectedDate, setSelectedDate] = useState(upcomingDates[1].iso);
  const [selectedSlot, setSelectedSlot] = useState("12:00 PM");
  const [name, setName] = useState("");
  const [locality, setLocality] = useState("");
  const [error, setError] = useState("");
  const [consultPass, setConsultPass] = useState(null);

  const formattedDate = useMemo(() => {
    const preset = upcomingDates.find((d) => d.iso === selectedDate);
    return preset ? `${preset.shortLabel} (${preset.fullLabel})` : selectedDate;
  }, [selectedDate, upcomingDates]);

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    STUDIO_CONFIG.address
  )}`;

  const handleBookConsultation = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name so we can issue your Consultation Pass.");
      return;
    }
    setError("");

    const passId = `FA-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = [
      `Hello *${STUDIO_CONFIG.name}*! I would like to confirm my Design Consultation.`,
      `*Consultation Pass:* #${passId}`,
      "",
      `*Name:* ${name.trim()}`,
      locality.trim() ? `*Locality / City:* ${locality.trim()}` : null,
      `*Property:* ${propertyType}`,
      selectedStyle ? `*Preferred Aesthetic:* ${selectedStyle}` : null,
      `*Architect:* ${selectedArchitect}`,
      `*Mode:* ${visitMode}`,
      `*Date & Time:* ${formattedDate} at ${selectedSlot}`,
      "",
      `Please confirm my slot. Thank you!`,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(lines.join("\n"));
    const calendarUrl = buildCalendarUrl({
      dateIso: selectedDate,
      slot: selectedSlot,
      title: `${STUDIO_CONFIG.name} Consultation (#${passId})`,
      details: `${visitMode} for ${propertyType} | Lead: ${selectedArchitect} | Desk: ${STUDIO_CONFIG.displayPhone}`,
    });

    setConsultPass({
      passId,
      name: name.trim(),
      propertyType,
      visitMode,
      architect: selectedArchitect,
      date: formattedDate,
      slot: selectedSlot,
      whatsappUrl,
      calendarUrl,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="consultation"
      className="border-t border-[#231A15]/10 bg-[#EFE8DD]/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85538]">
            {t.consultBadge}
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#231A15] sm:text-4xl">
            {t.consultHeading}
          </h2>
        </div>

        {consultPass && (
          <div className="mt-6 rounded-3xl border border-emerald-600/30 bg-emerald-50 p-5 shadow-xs sm:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#231A15] text-[#C9A36E]">
                  <Ticket className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Consultation Pass Ready
                    </span>
                    <span className="rounded-full bg-[#231A15] px-2.5 py-0.5 text-xs font-bold text-[#C9A36E]">
                      #{consultPass.passId}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#231A15]">
                    {consultPass.name} • {consultPass.visitMode} ({consultPass.propertyType})
                  </p>
                  <p className="mt-0.5 text-xs text-[#5E5047]">
                    {consultPass.date} at {consultPass.slot} • {consultPass.architect}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={consultPass.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#231A15]/20 bg-white px-4 py-2 text-xs font-semibold text-[#231A15] hover:border-[#231A15]"
                >
                  <CalendarPlus className="h-4 w-4 text-[#A85538]" />
                  Add to Google Calendar
                </a>
                <a
                  href={consultPass.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Re-open WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left: Zero-Friction Form */}
          <form
            onSubmit={handleBookConsultation}
            noValidate
            className="space-y-5 rounded-3xl border border-[#231A15]/12 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            {selectedStyle && (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE8DD] px-3.5 py-1.5 text-xs font-semibold text-[#231A15]">
                <span>Selected Style Moodboard:</span>
                <span className="text-[#A85538]">{selectedStyle}</span>
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5E5047]">
                1. Property Type
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {PROPERTY_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPropertyType(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      propertyType === item
                        ? "border-[#231A15] bg-[#231A15] text-[#FAF6F0]"
                        : "border-[#231A15]/15 bg-[#FAF6F0] text-[#5E5047] hover:border-[#231A15]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5E5047]">
                2. Consultation Mode &amp; Lead Architect
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {VISIT_MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVisitMode(mode)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      visitMode === mode
                        ? "border-[#A85538] bg-[#A85538] text-white"
                        : "border-[#231A15]/15 bg-[#FAF6F0] text-[#5E5047] hover:border-[#A85538]"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {ARCHITECT_OPTIONS.map((arch) => (
                  <button
                    key={arch}
                    type="button"
                    onClick={() => onChangeArchitect(arch)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                      selectedArchitect === arch
                        ? "border-[#231A15] bg-[#EFE8DD] text-[#231A15]"
                        : "border-[#231A15]/10 text-[#5E5047] hover:border-[#231A15]/40"
                    }`}
                  >
                    {arch}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E5047]">
                  <Calendar className="h-3.5 w-3.5 text-[#A85538]" />
                  3. Preferred Day
                </span>
                <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                  {upcomingDates.map((day) => (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDate(day.iso)}
                      className={`rounded-xl border px-1.5 py-2 text-center text-[11px] transition-all ${
                        selectedDate === day.iso
                          ? "border-[#231A15] bg-[#231A15] text-white"
                          : "border-[#231A15]/12 bg-[#FAF6F0] text-[#231A15]"
                      }`}
                    >
                      <span className="block font-semibold">{day.shortLabel}</span>
                      <span className="block opacity-80">{day.dateLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E5047]">
                  <Clock className="h-3.5 w-3.5 text-[#A85538]" />
                  4. Time Slot
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selectedSlot === slot
                          ? "border-[#231A15] bg-[#231A15] text-white"
                          : "border-[#231A15]/12 bg-[#FAF6F0] text-[#231A15]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-3 border-t border-[#231A15]/10 pt-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="flagship-consult-name"
                  className="mb-1 block text-xs font-medium text-[#5E5047]"
                >
                  Your Name *
                </label>
                <input
                  id="flagship-consult-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="e.g. Siddharth / Meera"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  className="w-full rounded-xl border border-[#231A15]/15 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#231A15] placeholder:text-[#5E5047]/60 focus:border-[#231A15] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="flagship-consult-city"
                  className="mb-1 block text-xs font-medium text-[#5E5047]"
                >
                  Locality / City (Optional)
                </label>
                <input
                  id="flagship-consult-city"
                  type="text"
                  placeholder="e.g. Koregaon Park, Pune"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full rounded-xl border border-[#231A15]/15 bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#231A15] placeholder:text-[#5E5047]/60 focus:border-[#231A15] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.consultBtn}</span>
            </button>
          </form>

          {/* Right: Studio Map, Call & 1-Tap Queries */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
              className="flex items-center gap-3.5 rounded-2xl border border-[#231A15]/12 bg-white p-4 transition-colors hover:border-[#A85538]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#231A15] text-[#C9A36E]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#5E5047]">Principal Concierge Desk</p>
                <p className="text-sm font-semibold text-[#231A15]">
                  {STUDIO_CONFIG.displayPhone}
                </p>
              </div>
            </a>

            <div className="overflow-hidden rounded-2xl border border-[#231A15]/12 bg-white">
              <iframe
                title="Forma Bespoke Studio Map"
                src="https://maps.google.com/maps?q=Koregaon%20Park%20Pune&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-40 w-full"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A85538]" />
                  <p className="text-xs leading-relaxed text-[#5E5047]">
                    {STUDIO_CONFIG.address}
                  </p>
                </div>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#231A15] px-3 py-1.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#3A2C24]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#C9A36E]" />
                  Map
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#231A15]/12 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A85538]">
                1-Tap WhatsApp Queries
              </p>
              <div className="mt-3 space-y-2">
                {QUICK_QUERIES.map((query) => (
                  <a
                    key={query}
                    href={buildWhatsAppUrl(query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#231A15]/10 bg-[#FAF6F0] px-3.5 py-2.5 text-xs font-medium text-[#231A15] transition-colors hover:border-emerald-600 hover:bg-emerald-50/50"
                  >
                    <span>{query}</span>
                    <Send className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
