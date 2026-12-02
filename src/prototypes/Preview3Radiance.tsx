"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Baby,
  Clock,
  Coffee,
  Instagram,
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

const DIETARY_OPTIONS: readonly ("All" | DietaryTag)[] = ["All", "GF", "DF", "V", "Kids"];

export function Preview3Radiance({ onOpenCatering }: PreviewProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory["id"]>("brekkie");
  const [dietary, setDietary] = useState<"All" | DietaryTag>("All");

  const currentCategory =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0];
  const visibleItems =
    dietary === "All"
      ? currentCategory.items
      : MENU_CATEGORIES.flatMap((c) => c.items).filter((item) =>
          item.dietary.includes(dietary)
        );

  return (
    <div className="min-h-screen bg-[#16120F] text-[#F5EFE6] selection:bg-[#DDA14A]/30 selection:text-[#F5EFE6] pb-24">
      {/* Golden-Hour Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#16120F]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top-radiance">
            <BrandLogo variant="full" theme="dark" size="sm" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5B6A2] md:flex"
          >
            <a href="#menu-radiance" className="transition hover:text-[#DDA14A]">
              Menu
            </a>
            <a href="#sanctuary-radiance" className="transition hover:text-[#DDA14A]">
              Family Space
            </a>
            <a href="#instagram-radiance" className="transition hover:text-[#DDA14A]">
              Instagram
            </a>
            <a href="#visit-radiance" className="transition hover:text-[#DDA14A]">
              Visit
            </a>
          </nav>

          <button
            type="button"
            onClick={() => onOpenCatering()}
            className="tactile-press rounded-full bg-[#DDA14A] px-4 py-2 text-xs font-semibold text-[#16120F] hover:bg-[#EBB463]"
          >
            Catering &amp; Tables
          </button>
        </div>
      </header>

      {/* Atmospheric Lantern-Glow Hero */}
      <section id="top-radiance" className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
        {/* Soft Golden Lantern Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#DDA14A]/14 blur-[120px]"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <LiveStatusBadge theme="radiance" />
              <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                <MaskLine delay={0.04}>Warm light,</MaskLine>
                <MaskLine delay={0.14}>
                  <span className="italic font-normal text-[#DDA14A]">rich Botero craft</span> &amp;
                </MaskLine>
                <MaskLine delay={0.22}>Kingston hospitality.</MaskLine>
              </h1>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-relaxed text-[#C5B6A2] sm:text-base">
                At <strong>17 Denison St</strong>, morning coffee meets homemade brunch, real
                loose-leaf tea, and a bright kids&apos; play nook loved across Kingborough.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#menu-radiance"
                  className="group tactile-press inline-flex items-center gap-2 rounded-full bg-[#F5EFE6] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#16120F] hover:bg-[#DDA14A]"
                >
                  <span>Browse Menu</span>
                  <ArrowRight className="hover-arrow h-4 w-4" />
                </a>
                <a
                  href={CAFE_INFO.contact.phoneHref}
                  className="tactile-press inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-[#F5EFE6] hover:border-[#DDA14A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#DDA14A]" />
                  <span>{CAFE_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Editorial Photo Triptych */}
          <div className="mt-14 grid gap-5 md:grid-cols-12">
            <ClipReveal delay={0.1} className="md:col-span-5">
              <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#1F1915]">
                <img
                  src={assetPath("/images/coffee-pour.jpg")}
                  alt="Botero coffee latte art pour in warm light"
                  className="h-full min-h-[320px] max-h-[460px] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-[#16120F]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DDA14A] backdrop-blur-md">
                  Botero Coffee Bar
                </div>
              </div>
            </ClipReveal>

            <div className="grid gap-5 md:col-span-7">
              <ClipReveal delay={0.16}>
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1F1915]">
                  <img
                    src={assetPath("/images/brunch-spread.jpg")}
                    alt="Signature Tasmanian brunch spread at Salt & Light"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 rounded-full bg-[#16120F]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5EFE6] backdrop-blur-md">
                    Tasmanian Salmon · Noah&apos;s Brekkie · Croissants
                  </div>
                </div>
              </ClipReveal>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-[#DDA14A]/25 bg-[#1F1915] p-6 flex flex-col justify-between">
                  <Baby className="h-5 w-5 text-[#DDA14A]" />
                  <div className="mt-4">
                    <p className="font-serif text-xl font-semibold">Dedicated Kids&apos; Nook</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5B6A2]">
                      Safe, bright play corner for toddlers to 7 with kids&apos; grazing plates.
                    </p>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#1F1915] p-6 flex flex-col justify-between">
                  <Sparkles className="h-5 w-5 text-[#88B896]" />
                  <div className="mt-4">
                    <p className="font-serif text-xl font-semibold">GF, DF &amp; Catering</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5B6A2]">
                      Thoughtful dietary options daily plus fresh homemade event spreads.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast Menu Ledger */}
      <section
        id="menu-radiance"
        className="border-y border-white/10 bg-[#1B1511] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Sticky Rail */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DDA14A]">
                Menu Ledger · Sample Guide
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Crafted fresh, served warm.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C5B6A2]">
                Explore breakfast classics, loaded sourdough melts, Botero espresso, real loose-leaf
                tea, and plates for little diners.
              </p>

              {/* Category Selector */}
              <div className="mt-7 flex flex-col gap-2">
                {MENU_CATEGORIES.map((cat) => {
                  const isActive = dietary === "All" && cat.id === activeCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setDietary("All");
                        setActiveCategory(cat.id);
                      }}
                      className={`tactile-press flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        isActive
                          ? "border-[#DDA14A] bg-[#DDA14A] text-[#16120F]"
                          : "border-white/10 bg-[#231B15] text-[#E5D9C8] hover:border-[#DDA14A]/50"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="font-mono text-xs opacity-70">{cat.items.length}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dietary Chips */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E8E7B]">
                  Filter by Dietary
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {DIETARY_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDietary(opt)}
                      className={`tactile-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        dietary === opt
                          ? "bg-[#F5EFE6] text-[#16120F]"
                          : "border border-white/15 text-[#C5B6A2] hover:border-[#DDA14A]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Ledger Rows */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-white/10 bg-[#16120F] p-6 sm:p-8">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                    {dietary === "All" ? currentCategory.label : `${dietary} Menu Selections`}
                  </h3>
                  <span className="font-mono text-xs text-[#DDA14A]">AUD · MOCK DATA</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeCategory}-${dietary}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: UI_EASE_OUT }}
                    className="divide-y divide-white/10"
                  >
                    {visibleItems.map((item) => (
                      <div
                        key={item.id}
                        className="hover-menu-row flex flex-col justify-between gap-2.5 py-5 sm:flex-row sm:items-start"
                      >
                        <div className="max-w-xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-serif text-lg font-medium text-[#F5EFE6]">
                              {item.name}
                            </h4>
                            {item.badge && (
                              <span className="rounded-full bg-[#DDA14A]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F0BE73]">
                                {item.badge}
                              </span>
                            )}
                            {item.dietary.map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-[#88B896]/35 px-2 py-0.5 font-mono text-[10px] text-[#9BC9A8]"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#BDB09E]">
                            {item.description}
                          </p>
                          {item.note && (
                            <p className="mt-1 text-xs italic text-[#8D7F6E]">{item.note}</p>
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-base font-semibold tabular-nums text-[#DDA14A]">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family Space & Reviews Spotlight */}
      <section id="sanctuary-radiance" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <ClipReveal className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={assetPath("/images/hero-interior.jpg")}
                  alt="Sunlit interior tables at Salt & Light Café"
                  loading="lazy"
                  className="col-span-2 aspect-[16/10] w-full rounded-3xl border border-white/10 object-cover"
                />
                <img
                  src={assetPath("/images/kids-corner.jpg")}
                  alt="Dedicated kids play corner at Salt & Light"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
                />
                <img
                  src={assetPath("/images/ig-catering.jpg")}
                  alt="Homemade Tasmanian event catering spread"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
                />
              </div>
            </ClipReveal>

            <div className="lg:col-span-6">
              <EditorialReveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA14A]">
                  Warmth Beyond the Cup
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                  Spacious for prams, welcoming for every table.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C5B6A2] sm:text-base">
                  Whether it&apos;s an early Thursday coffee run from 7:30 AM, a relaxed playdate
                  morning, or fresh homemade catering for 60 guests, our kitchen is built around
                  genuine Kingston community care.
                </p>

                <div className="mt-8 space-y-4">
                  {LOCAL_REVIEWS.map((rev) => (
                    <blockquote
                      key={rev.author}
                      className="rounded-2xl border border-white/10 bg-[#1F1915] p-5"
                    >
                      <p className="text-sm leading-relaxed text-[#EFE6DA]">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                      <footer className="mt-2.5 text-xs font-semibold text-[#DDA14A]">
                        {rev.author} · <span className="text-[#9E8E7B]">{rev.context}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Official Instagram Showcase */}
      <InstagramEmbedSection theme="radiance" sectionId="instagram-radiance" />

      {/* Golden-Hour Visit & Catering Footer */}
      <footer id="visit-radiance" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandLogo variant="seal" theme="dark" size="lg" />
            </div>

            <div className="lg:col-span-4">
              <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA14A]">
                <Clock className="h-3.5 w-3.5" />
                Kingston Hours
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CAFE_INFO.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between border-b border-white/10 pb-2 text-[#C5B6A2]"
                  >
                    <span>{h.day}</span>
                    <span className="font-semibold text-[#F5EFE6]">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA14A]">
                <Coffee className="h-3.5 w-3.5" />
                Visit &amp; Connect
              </h3>
              <p className="mt-4 text-sm text-[#E5D9C8]">{CAFE_INFO.location.fullAddress}</p>
              <a
                href={CAFE_INFO.contact.phoneHref}
                className="mt-2 block text-lg font-semibold text-white hover:text-[#DDA14A]"
              >
                {CAFE_INFO.contact.phoneDisplay}
              </a>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-2 rounded-full bg-[#DDA14A] px-5 py-2.5 text-xs font-semibold text-[#16120F]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Open Maps</span>
                </a>
                <a
                  href={CAFE_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#F5EFE6] hover:border-[#DDA14A]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#DDA14A]" />
                  <span>Instagram</span>
                </a>
              </div>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-widest text-[#7E7060]">
                Preview 03 · Roast &amp; Radiance · {CAFE_INFO.location.coordinates}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
