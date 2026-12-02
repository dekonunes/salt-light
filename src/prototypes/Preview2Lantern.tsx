"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Baby,
  Coffee,
  Instagram,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  CAFE_INFO,
  LOCAL_REVIEWS,
  MENU_CATEGORIES,
  type DietaryTag,
  type MenuCategory,
} from "@/data/cafe";
import { assetPath } from "@/lib/assets";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramEmbedSection } from "@/components/InstagramEmbedSection";
import {
  ClipReveal,
  EditorialReveal,
  LiveStatusBadge,
  MaskLine,
  UI_EASE_OUT,
} from "@/components/MotionPrimitives";

interface PreviewProps {
  onOpenCatering: (defaultOption?: string) => void;
}

const DIETARY_CHIPS: readonly ("All" | DietaryTag)[] = ["All", "GF", "DF", "V", "Kids"];

export function Preview2Lantern({ onOpenCatering }: PreviewProps) {
  const [selectedCat, setSelectedCat] = useState<MenuCategory["id"]>("brekkie");
  const [dietary, setDietary] = useState<"All" | DietaryTag>("All");

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === selectedCat) ?? MENU_CATEGORIES[0];
  const filteredItems =
    dietary === "All"
      ? activeCategory.items
      : MENU_CATEGORIES.flatMap((c) => c.items).filter((item) =>
          item.dietary.includes(dietary)
        );

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#1F2E33] selection:bg-[#C86D4B]/20 selection:text-[#1F2E33] pb-24">
      {/* Crisp Kinfolk Centered Header */}
      <header className="sticky top-0 z-30 border-b border-[#E7E0D5] bg-[#FDFCF9]/88 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-center px-5 py-3.5 sm:px-8 md:grid-cols-3">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#52646B] md:flex"
          >
            <a href="#bento-lantern" className="hover:text-[#1F2E33]">
              The Café
            </a>
            <a href="#menu-lantern" className="hover:text-[#1F2E33]">
              Menu
            </a>
            <a href="#instagram-lantern" className="hover:text-[#1F2E33]">
              Feed
            </a>
          </nav>

          <a href="#top-lantern" className="flex items-center md:justify-center">
            <BrandLogo variant="full" theme="botanical" size="sm" />
          </a>

          <div className="flex items-center justify-end gap-2.5">
            <div className="hidden lg:block">
              <LiveStatusBadge theme="lantern" compact />
            </div>
            <button
              type="button"
              onClick={() => onOpenCatering()}
              className="tactile-press rounded-full bg-[#C86D4B] px-4 py-2 text-xs font-semibold text-[#FDFCF9] hover:bg-[#B25C3C]"
            >
              Enquire
            </button>
          </div>
        </div>
      </header>

      {/* Airy Framed Daylight Hero */}
      <section id="top-lantern" className="pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <LiveStatusBadge theme="lantern" />
            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#1F2E33] sm:text-6xl">
              <MaskLine delay={0.04}>Light-filled space for</MaskLine>
              <MaskLine delay={0.14}>
                <span className="italic text-[#C86D4B]">coffee, brunch</span> &amp; little ones.
              </MaskLine>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#52646B]">
              Salt &amp; Light Café at 17 Denison St, Kingston — Botero specialty espresso, real
              loose-leaf teas, a sunlit kids&apos; play area, and homemade Tasmanian food.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#menu-lantern"
                className="tactile-press rounded-full bg-[#1F2E33] px-6 py-3 text-sm font-semibold text-[#FDFCF9] hover:bg-[#2F434A]"
              >
                View Sample Menu
              </a>
              <a
                href={CAFE_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex items-center gap-2 rounded-full border border-[#D9D0C3] bg-[#F5F1E9] px-5 py-3 text-sm font-semibold text-[#1F2E33] hover:border-[#1F2E33]/40"
              >
                <Instagram className="h-4 w-4 text-[#C86D4B]" />
                <span>{CAFE_INFO.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Wide Daylight Hero Photograph + Glass Info Strip */}
          <ClipReveal delay={0.15} className="mt-10">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-[#E4DDD2] shadow-[0_26px_70px_rgba(31,46,51,0.1)]">
              <img
                src={assetPath("/images/hero-interior.jpg")}
                alt="Bright sunlit tables and greenery inside Salt & Light Café Kingston"
                className="aspect-[16/9] max-h-[540px] w-full object-cover"
              />
              <div className="grid gap-3 border-t border-white/40 bg-[#FDFCF9]/88 p-4 backdrop-blur-xl sm:grid-cols-4 sm:p-5">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C86D4B]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6A7B81]">
                      Location
                    </p>
                    <p className="text-xs font-semibold">17 Denison St, Kingston</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Coffee className="h-4 w-4 shrink-0 text-[#C86D4B]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6A7B81]">
                      Coffee &amp; Tea
                    </p>
                    <p className="text-xs font-semibold">Botero &amp; Loose-Leaf</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Baby className="h-4 w-4 shrink-0 text-[#5D7463]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6A7B81]">
                      Kids&apos; Area
                    </p>
                    <p className="text-xs font-semibold">Play Nook (Ages 0–7)</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Leaf className="h-4 w-4 shrink-0 text-[#5D7463]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6A7B81]">
                      Hours
                    </p>
                    <p className="text-xs font-semibold">Mon–Fri · Thu from 7:30</p>
                  </div>
                </div>
              </div>
            </div>
          </ClipReveal>
        </div>
      </section>

      {/* Bento Showcase Grid */}
      <section id="bento-lantern" className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C86D4B]">
                  01 / Designed Around Real Mornings
                </span>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                  Four things Kingston locals come back for.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenCatering()}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D4B] hover:underline"
              >
                <span>Plan catering or a group table</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </EditorialReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {/* Bento 1: Kids Play Corner */}
            <div className="hover-lift md:col-span-7 overflow-hidden rounded-[2rem] border border-[#E4DDD2] bg-[#F5F1E9] flex flex-col">
              <div className="p-7 pb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5D7463]">
                  Family Sanctuary
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium">
                  A dedicated kids&apos; play corner — so you can sip your coffee hot.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52646B]">
                  Open, bright sightlines from surrounding tables, wooden toys for toddlers to 7,
                  plus our famous Kids&apos; Grazing Plate and fluffy babyccinos.
                </p>
              </div>
              <div className="mt-auto px-5 pb-5">
                <img
                  src={assetPath("/images/kids-corner.jpg")}
                  alt="Kids play corner with wooden kitchen and toys in morning light"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Bento 2: Botero Coffee */}
            <div className="hover-lift md:col-span-5 overflow-hidden rounded-[2rem] border border-[#E4DDD2] bg-[#1F2E33] text-[#FDFCF9] flex flex-col justify-between">
              <div className="p-7 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2A689]">
                  Botero Coffee Bar
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium">
                  Tasmanian espresso &amp; real loose-leaf teas.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C9D5D9]">
                  Smooth Botero pours alongside glass pots of genuine loose-leaf tea — zero tea
                  bags, generous plant-milk choices.
                </p>
              </div>
              <div className="px-5 pb-5">
                <img
                  src={assetPath("/images/coffee-pour.jpg")}
                  alt="Barista pouring Botero coffee latte art"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Bento 3: Inclusive GF & DF */}
            <div className="hover-lift md:col-span-5 rounded-[2rem] border border-[#E4DDD2] bg-white p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5D7463]">
                  Inclusive Kitchen
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium">
                  Thoughtful GF &amp; DF choices every day.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52646B]">
                  From gluten-free sourdough toasties and grilled Tasmanian salmon to dairy-free
                  smoothies and plant milks.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {(["GF", "DF", "V", "Kids"] as const).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setDietary(tag);
                      document.getElementById("menu-lantern")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="tactile-press rounded-full border border-[#5D7463]/30 bg-[#5D7463]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#3B5544] hover:bg-[#5D7463] hover:text-white"
                  >
                    Filter {tag} Menu →
                  </button>
                ))}
              </div>
            </div>

            {/* Bento 4: Event Catering */}
            <div className="hover-lift md:col-span-7 rounded-[2rem] border border-[#E4DDD2] bg-[#EFE8DC] p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div className="max-w-md">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C86D4B]">
                  Homemade Event Catering
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium">
                  Fresh grazing boards &amp; morning teas for Kingston events.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52646B]">
                  Schools, church functions, workplace lunches, and family milestones — tailored
                  fresh to your dietary list.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCatering("Morning Tea & Pastry Platters")}
                className="tactile-press mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1F2E33] px-5 py-3 text-xs font-semibold text-[#FDFCF9] hover:bg-[#2F434A] sm:mt-0"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E2A689]" />
                <span>Request Quote</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Printed Café Sheet Menu */}
      <section id="menu-lantern" className="border-y border-[#E7E0D5] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Sidebar Intro & Photo */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C86D4B]">
                02 / Sample Menu
              </span>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Morning plates &amp; midday melts.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52646B]">
                Illustrative café menu showcasing Salt &amp; Light&apos;s Kingston favourites. Tap
                any category or dietary chip to explore.
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {DIETARY_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setDietary(chip)}
                    className={`tactile-press rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                      dietary === chip
                        ? "bg-[#C86D4B] text-white"
                        : "border border-[#DDD5C9] bg-[#FDFCF9] text-[#52646B] hover:border-[#1F2E33]"
                    }`}
                  >
                    {chip === "All" ? "ALL" : chip}
                  </button>
                ))}
              </div>

              <div className="mt-7 overflow-hidden rounded-3xl border border-[#E4DDD2]">
                <img
                  src={assetPath("/images/brunch-spread.jpg")}
                  alt="Brunch table spread at Salt & Light Café"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            {/* Right Printed Menu Column */}
            <div className="lg:col-span-8">
              {dietary === "All" && (
                <div className="no-scrollbar flex gap-5 overflow-x-auto border-b border-[#E7E0D5] pb-3">
                  {MENU_CATEGORIES.map((cat) => {
                    const active = cat.id === selectedCat;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCat(cat.id)}
                        className={`relative shrink-0 pb-2 text-sm font-semibold transition ${
                          active ? "text-[#1F2E33]" : "text-[#7A8B91] hover:text-[#1F2E33]"
                        }`}
                      >
                        {cat.label}
                        {active && (
                          <motion.span
                            layoutId="lanternMenuUnderline"
                            className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-[#C86D4B]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedCat}-${dietary}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: UI_EASE_OUT }}
                  className="mt-6 grid gap-4 sm:grid-cols-2"
                >
                  {filteredItems.map((item) => (
                    <article
                      key={item.id}
                      className="hover-lift flex flex-col justify-between rounded-2xl border border-[#EAE2D6] bg-[#FDFCF9] p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-serif text-lg font-medium leading-snug text-[#1F2E33]">
                            {item.name}
                          </h3>
                          <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-[#C86D4B]">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#52646B] sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2">
                        {item.badge && (
                          <span className="rounded-md bg-[#EFE8DC] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#1F2E33]">
                            {item.badge}
                          </span>
                        )}
                        {item.dietary.map((d) => (
                          <span
                            key={d}
                            className="rounded-md border border-[#5D7463]/30 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#476451]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Official Instagram Showcase */}
      <InstagramEmbedSection theme="lantern" sectionId="instagram-lantern" />

      {/* Reviews & Botanical Visit Footer */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {LOCAL_REVIEWS.map((rev) => (
              <figure
                key={rev.author}
                className="rounded-3xl border border-[#E4DDD2] bg-[#F5F1E9]/60 p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#1F2E33]">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#6A7B81]">
                  {rev.author} — {rev.context}
                </figcaption>
              </figure>
            ))}
          </div>

          <footer className="mt-14 rounded-[2.25rem] border border-[#E4DDD2] bg-[#1F2E33] p-8 text-[#FDFCF9] sm:p-12">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <BrandLogo variant="seal" theme="dark" size="md" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2A689]">
                  Opening Hours
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#D6E1E4]">
                  {CAFE_INFO.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span>{h.shortDay}</span>
                      <span className="font-semibold text-white">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2A689]">
                    Find Us in Kingston
                  </p>
                  <p className="mt-3 text-sm text-[#D6E1E4]">{CAFE_INFO.location.fullAddress}</p>
                  <a
                    href={CAFE_INFO.contact.phoneHref}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E2A689]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {CAFE_INFO.contact.phoneDisplay}
                  </a>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={CAFE_INFO.location.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press rounded-full bg-[#C86D4B] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Google Maps
                    </a>
                    <a
                      href={CAFE_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white"
                    >
                      Instagram
                    </a>
                  </div>
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-[#90A4AA]">
                  Preview 02 · Morning Lantern
                </p>
              </div>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
