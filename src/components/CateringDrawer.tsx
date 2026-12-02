"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, CheckCircle2, Phone, Users, X } from "lucide-react";
import { CAFE_INFO, CATERING_OPTIONS } from "@/data/cafe";
import { BrandLogo } from "@/components/BrandLogo";

export type DrawerTheme = "sunlit" | "lantern" | "radiance";

interface CateringDrawerProps {
  open: boolean;
  onClose: () => void;
  defaultOption?: string;
  theme: DrawerTheme;
}

export function CateringDrawer({
  open,
  onClose,
  defaultOption,
  theme,
}: CateringDrawerProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState("15–30 guests");
  const [occasion, setOccasion] = useState<string>(
    defaultOption || CATERING_OPTIONS[0]
  );
  const [prevDefaultOption, setPrevDefaultOption] = useState(defaultOption);
  if (defaultOption !== prevDefaultOption) {
    setPrevDefaultOption(defaultOption);
    if (defaultOption) {
      setOccasion(defaultOption);
    }
  }
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const isDark = theme === "radiance";
  const panelClass = isDark
    ? "bg-[#18130F] text-[#F5EFE6] border-l border-[#33271F]"
    : theme === "lantern"
      ? "bg-[#FDFCF9] text-[#1F2E33] border-l border-[#E4DDD2]"
      : "bg-[#FBF8F3] text-[#231B15] border-l border-[#E3D7C5]";

  const inputClass = isDark
    ? "bg-[#231B15] border-[#3A2E25] text-[#F5EFE6] placeholder:text-[#8E7D6A] focus:border-[#DDA14A]"
    : theme === "lantern"
      ? "bg-white border-[#DDD5C9] text-[#1F2E33] placeholder:text-[#8A999E] focus:border-[#C86D4B]"
      : "bg-white border-[#DFD2BE] text-[#231B15] placeholder:text-[#968371] focus:border-[#D4943A]";

  const submitClass = isDark
    ? "bg-[#DDA14A] text-[#16120F] hover:bg-[#EBB463]"
    : theme === "lantern"
      ? "bg-[#C86D4B] text-[#FDFCF9] hover:bg-[#B25C3C]"
      : "bg-[#231B15] text-[#FBF8F3] hover:bg-[#3A2E25]";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Catering and Table Enquiry">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Slide-over drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.32, 0.72, 0, 1] }}
            className={`relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto p-6 sm:p-8 shadow-2xl ${panelClass}`}
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo
                variant="full"
                size="sm"
                theme={isDark ? "dark" : theme === "lantern" ? "botanical" : "warm"}
              />
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close enquiry drawer"
                className="tactile-press flex h-10 w-10 items-center justify-center rounded-full border border-current/15 hover:bg-current/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="my-auto flex flex-col items-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5D7463]/20 text-[#5D7463]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold">
                  Enquiry received!
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-80">
                  Thanks{name ? `, ${name}` : ""}! Our Kingston kitchen team will get back to you
                  shortly about <strong>{occasion}</strong> ({guests}).
                </p>
                <p className="mt-4 text-xs opacity-65">
                  Need something sooner? Call us directly on{" "}
                  <a href={CAFE_INFO.contact.phoneHref} className="underline">
                    {CAFE_INFO.contact.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className={`tactile-press mt-8 w-full rounded-full px-6 py-3.5 text-sm font-semibold ${submitClass}`}
                >
                  Back to Salt &amp; Light
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 flex flex-1 flex-col gap-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-65">
                    Kingston Community Kitchen
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-tight">
                    Catering &amp; Family Table Enquiry
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">
                    Fresh homemade platters with generous GF &amp; DF options, or reserve a sunny
                    table right beside our kids&apos; play area.
                  </p>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-75">
                    What can we help with?
                  </span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className={`w-full rounded-2xl border px-4 py-3 text-base outline-none transition ${inputClass}`}
                  >
                    {CATERING_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-75">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah"
                      className={`w-full rounded-2xl border px-4 py-3 text-base outline-none transition ${inputClass}`}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-75">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="04XX XXX XXX"
                      className={`w-full rounded-2xl border px-4 py-3 text-base outline-none transition ${inputClass}`}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-75">
                    <Users className="h-3.5 w-3.5" />
                    Group Size
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`w-full rounded-2xl border px-4 py-3 text-base outline-none transition ${inputClass}`}
                  >
                    <option value="2–6 guests (Cafe Table)">2–6 guests (Café Table)</option>
                    <option value="8–15 guests">8–15 guests</option>
                    <option value="15–30 guests">15–30 guests</option>
                    <option value="30–60+ guests (Event Catering)">30–60+ guests (Event Catering)</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-75">
                    <Calendar className="h-3.5 w-3.5" />
                    Preferred Date &amp; Dietary Notes (GF / DF / Kids)
                  </span>
                  <textarea
                    rows={3}
                    value={dietaryNotes}
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    placeholder="Tell us your date, any gluten-free or dairy-free needs, or if you'd like high chairs near the play corner..."
                    className={`w-full resize-none rounded-2xl border px-4 py-3 text-base outline-none transition ${inputClass}`}
                  />
                </label>

                <div className="mt-auto pt-2 space-y-3">
                  <button
                    type="submit"
                    className={`tactile-press w-full rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition ${submitClass}`}
                  >
                    Send Enquiry to Kingston Kitchen
                  </button>
                  <a
                    href={CAFE_INFO.contact.phoneHref}
                    className="flex items-center justify-center gap-2 py-1 text-xs font-medium opacity-75 hover:opacity-100"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Or call us directly: {CAFE_INFO.contact.phoneDisplay}</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
