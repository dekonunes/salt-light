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
  UtensilsCrossed,
} from "lucide-react";
import {
  CAFE_HIGHLIGHTS,
  CAFE_INFO,
  LOCAL_REVIEWS,
  MARQUEE_NOTES,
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

const DIETARY_FILTERS: readonly ("All" | DietaryTag)[] = [
  "All",
  "GF",
  "DF",
  "V",
  "Kids",
];

export function Preview1Sunlit({ onOpenCatering }: PreviewProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory["id"]>("brekkie");
  const [dietaryFilter, setDietaryFilter] = useState<"All" | DietaryTag>("All");

  const currentCategory =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0];

  const visibleItems =
    dietaryFilter === "All"
      ? currentCategory.items
      : MENU_CATEGORIES.flatMap((cat) => cat.items).filter((item) =>
          item.dietary.includes(dietaryFilter)
        );

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#231B15] selection:bg-[#D4943A]/25 selection:text-[#231B15] pb-24">
      {/* Sticky Warm Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5DAC8]/80 bg-[#FBF8F3]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top-sunlit" className="group inline-flex items-center">
            <BrandLogo variant="full" theme="warm" size="sm" />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#544437] md:flex"
          >
            <a href="#space-sunlit" className="transition hover:text-[#231B15]">
              Our Space
            </a>
            <a href="#menu-sunlit" className="transition hover:text-[#231B15]">
              Menu
            </a>
            <a href="#instagram-sunlit" className="transition hover:text-[#231B15]">
              Instagram
            </a>
            <a href="#visit-sunlit" className="transition hover:text-[#231B15]">
              Visit &amp; Hours
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CAFE_INFO.contact.phoneHref}
              className="tactile-press hidden items-center gap-1.5 rounded-full border border-[#DFD2BE] bg-white/75 px-3.5 py-2 text-xs font-semibold text-[#231B15] hover:border-[#231B15]/40 sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#B67622]" />
              <span>{CAFE_INFO.contact.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenCatering()}
              className="tactile-press rounded-full bg-[#231B15] px-4 py-2 text-xs font-semibold text-[#FBF8F3] hover:bg-[#3A2D22]"
            >
              Catering &amp; Tables
            </button>
          </div>
        </div>
      </header>

      {/* Split Sunlit Editorial Hero */}
      <section id="top-sunlit" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[440px] rounded-full bg-[#E9B96E]/20 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <LiveStatusBadge theme="sunlit" />
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-[#231B15] sm:text-5xl lg:text-[3.65rem]">
              <MaskLine delay={0.04}>Sunlit mornings,</MaskLine>
              <MaskLine delay={0.12}>
                <span className="italic font-normal text-[#B67622]">Botero pours</span> &amp;
              </MaskLine>
              <MaskLine delay={0.2}>room for little feet.</MaskLine>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#5C4B3E] sm:text-lg">
              Tucked on <strong>17 Denison St, Kingston</strong> — a bright, spacious community café
              serving Tasmanian-supplied Botero coffee, real loose-leaf teas, generous GF &amp; DF
              brunch, and a dedicated kids&apos; play corner.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#menu-sunlit"
                className="group tactile-press inline-flex items-center gap-2 rounded-full bg-[#231B15] px-6 py-3.5 text-sm font-semibold text-[#FBF8F3] hover:bg-[#392B20]"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="hover-arrow h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenCatering("Family Table Reservation (with Kids' Play Area)")}
                className="tactile-press inline-flex items-center gap-2 rounded-full border border-[#D7C7B0] bg-[#F3ECE0]/80 px-5 py-3.5 text-sm font-semibold text-[#231B15] hover:border-[#231B15]/40"
              >
                <Baby className="h-4 w-4 text-[#5D7463]" />
                <span>Reserve by Play Area</span>
              </button>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#E4D8C5] pt-6">
              <div>
                <p className="font-serif text-lg font-semibold text-[#231B15]">Botero</p>
                <p className="text-xs text-[#6E5B4B]">Tasmanian coffee bar</p>
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-[#231B15]">Ages 0–7</p>
                <p className="text-xs text-[#6E5B4B]">Dedicated kids&apos; nook</p>
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-[#231B15]">GF &amp; DF</p>
                <p className="text-xs text-[#6E5B4B]">Inclusive daily menu</p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Photo Composition */}
          <div className="relative lg:col-span-6">
            <ClipReveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-[#E3D6C3] bg-[#F3ECE0] shadow-[0_24px_70px_rgba(35,27,21,0.12)]">
                <img
                  src={assetPath("/images/hero-interior.jpg")}
                  alt="Sunlit interior of Salt & Light Café in Kingston, Tasmania"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </ClipReveal>

            {/* Floating Botero Coffee Inset Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: UI_EASE_OUT }}
              className="mt-4 flex items-center gap-4 rounded-3xl border border-[#E3D6C3] bg-[#FBF8F3]/95 p-3 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:max-w-[290px]"
            >
              <img
                src={assetPath("/images/coffee-pour.jpg")}
                alt="Silky latte art poured at Salt & Light Café"
                className="h-20 w-20 shrink-0 rounded-2xl object-cover"
              />
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B67622]">
                  On the Grinder
                </span>
                <p className="mt-0.5 font-serif text-base font-semibold leading-snug text-[#231B15]">
                  Botero Specialty Roast
                </p>
                <p className="mt-0.5 text-xs text-[#6A5849]">
                  Velvety Tassie milk &amp; oat always ready.
                </p>
              </div>
            </motion.div>

            {/* Subtle rotating Botanical Seal Badge */}
            <div className="pointer-events-none absolute -right-4 -top-5 hidden sm:block">
              <div className="rounded-full border border-[#E3D6C3] bg-[#FBF8F3] p-2 shadow-lg">
                <BrandLogo variant="mark" theme="warm" size="md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Continuous Marquee */}
      <div className="marquee-wrap overflow-hidden border-y border-[#E3D6C3] bg-[#231B15] py-3.5 text-[#F5EFE6]">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_NOTES, ...MARQUEE_NOTES].map((note, idx) => (
            <span
              key={`${note}-${idx}`}
              className="inline-flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              <span>{note}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D4943A]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Our Space & Family Hospitality */}
      <section id="space-sunlit" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5D7463]">
                17 Denison St · Community Table
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Built for unhurried catch-ups, busy parents &amp; Kingston locals.
              </h2>
            </div>
          </EditorialReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CAFE_HIGHLIGHTS.map((item, idx) => (
              <EditorialReveal key={item.number} delay={idx * 0.08}>
                <article className="hover-lift flex h-full flex-col justify-between rounded-3xl border border-[#E3D6C3] bg-white/75 p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#B67622]">
                        {item.number}
                      </span>
                      <span className="rounded-full bg-[#F3ECE0] px-3 py-1 text-[11px] font-semibold text-[#5C4B3E]">
                        {item.metric}
                      </span>
                    </div>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7463]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#231B15]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C4B3E]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>

          {/* Two-Photo Editorial Story Row */}
          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <ClipReveal className="md:col-span-7">
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-[#E3D6C3]">
                <img
                  src={assetPath("/images/brunch-spread.jpg")}
                  alt="Grilled Tasmanian salmon, prawn croissant, bagels, and flat whites at Salt & Light"
                  loading="lazy"
                  className="h-full min-h-[300px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231B15]/80 via-[#231B15]/30 to-transparent p-6 text-[#FBF8F3]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9B96E]">
                    All-Day Kitchen
                  </p>
                  <p className="mt-1 font-serif text-xl">
                    Noah&apos;s Big Brekkie, Grilled Tassie Salmon &amp; Prawn Croissants.
                  </p>
                </div>
              </div>
            </ClipReveal>

            <ClipReveal delay={0.1} className="md:col-span-5">
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-[#E3D6C3]">
                <img
                  src={assetPath("/images/kids-corner.jpg")}
                  alt="Sunlit dedicated kids play corner at Salt & Light Café Kingston"
                  loading="lazy"
                  className="h-full min-h-[300px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231B15]/80 via-[#231B15]/30 to-transparent p-6 text-[#FBF8F3]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BC4A7]">
                    Family Friendly · Ages 0–7
                  </p>
                  <p className="mt-1 font-serif text-xl">
                    Dedicated kids&apos; play area &amp; fresh grazing plates.
                  </p>
                </div>
              </div>
            </ClipReveal>
          </div>
        </div>
      </section>

      {/* Interactive Mock Menu */}
      <section id="menu-sunlit" className="border-t border-[#E5DAC8] bg-[#FBF8F3] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B67622]">
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  Mock Café Menu · Indicative Seasonal Guide
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  Made fresh from 8 AM.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4B3E] sm:text-base">
                  Filter by category or dietary preference. Gluten-free sourdough, dairy-free milks,
                  and kids&apos; grazing options are always on hand.
                </p>
              </div>

              {/* Dietary Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {DIETARY_FILTERS.map((tag) => {
                  const active = dietaryFilter === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setDietaryFilter(tag)}
                      className={`tactile-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#5D7463] text-white"
                          : "border border-[#DFD2BE] bg-white text-[#5C4B3E] hover:border-[#5D7463]"
                      }`}
                    >
                      {tag === "All" ? "All Dietary" : tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </EditorialReveal>

          {/* Category Tabs */}
          {dietaryFilter === "All" && (
            <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
              {MENU_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`tactile-press shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#231B15] text-[#FBF8F3]"
                        : "border border-[#DFD2BE] bg-[#F3ECE0]/70 text-[#5C4B3E] hover:border-[#231B15]/40"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Menu Sheet */}
          <div className="mt-8 rounded-[2rem] border border-[#E3D6C3] bg-white/85 p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAE0CF] pb-5">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#231B15]">
                  {dietaryFilter === "All"
                    ? currentCategory.label
                    : `${dietaryFilter} Friendly Picks Across the Menu`}
                </h3>
                <p className="mt-1 text-sm text-[#6E5B4B]">
                  {dietaryFilter === "All"
                    ? currentCategory.subtitle
                    : `Showing ${visibleItems.length} dishes suited for ${dietaryFilter} diners.`}
                </p>
              </div>
              <span className="rounded-full bg-[#F3ECE0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6858]">
                Sample Pricing · AUD
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${dietaryFilter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: UI_EASE_OUT }}
                className="mt-2 divide-y divide-[#EFE6D7]"
              >
                {visibleItems.map((item) => (
                  <div
                    key={item.id}
                    className="hover-menu-row flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-start"
                  >
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#231B15]">
                          {item.name}
                        </h4>
                        {item.badge && (
                          <span className="rounded-full bg-[#D4943A]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#A06417]">
                            {item.badge}
                          </span>
                        )}
                        {item.dietary.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#5D7463]/30 bg-[#5D7463]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3F5645]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C4B3E]">
                        {item.description}
                      </p>
                      {item.note && (
                        <p className="mt-1 text-xs italic text-[#8B7765]">{item.note}</p>
                      )}
                    </div>
                    <span className="shrink-0 font-serif text-lg font-semibold tabular-nums text-[#231B15]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Official Instagram Showcase */}
      <InstagramEmbedSection theme="sunlit" sectionId="instagram-sunlit" />

      {/* Local Community Love */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {LOCAL_REVIEWS.map((review, idx) => (
              <EditorialReveal key={review.author} delay={idx * 0.08}>
                <figure className="flex h-full flex-col justify-between rounded-3xl border border-[#E3D6C3] bg-white/80 p-7">
                  <blockquote className="font-serif text-base leading-relaxed text-[#231B15]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#EFE6D7] pt-4">
                    <p className="text-sm font-semibold text-[#231B15]">{review.author}</p>
                    <p className="text-xs text-[#7A6858]">{review.context}</p>
                  </figcaption>
                </figure>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Hours Footer */}
      <footer id="visit-sunlit" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2.25rem] bg-[#231B15] p-8 text-[#F5EFE6] sm:p-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BrandLogo variant="full" theme="dark" size="md" />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D0C2B0]">
                {CAFE_INFO.tagline} Pop in after school drop-off or book homemade catering for your
                next Kingston gathering.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex items-center gap-2 rounded-full bg-[#D4943A] px-5 py-2.5 text-xs font-semibold text-[#16120F] hover:bg-[#E5A74D]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Directions to 17 Denison St</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenCatering()}
                  className="tactile-press inline-flex items-center gap-2 rounded-full border border-[#F5EFE6]/25 px-5 py-2.5 text-xs font-semibold text-[#F5EFE6] hover:bg-white/10"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D4943A]" />
                  <span>Enquire Catering</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4943A]">
                <Clock className="h-3.5 w-3.5" />
                Opening Hours
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CAFE_INFO.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-4 border-b border-white/10 pb-2 text-[#E6DACB]"
                  >
                    <span>{h.day}</span>
                    <span className="font-medium text-white">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-between">
              <div>
                <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4943A]">
                  <Coffee className="h-3.5 w-3.5" />
                  Say Hello
                </h3>
                <p className="mt-4 text-sm text-[#E6DACB]">{CAFE_INFO.location.fullAddress}</p>
                <a
                  href={CAFE_INFO.contact.phoneHref}
                  className="mt-2 block text-base font-semibold text-white hover:text-[#D4943A]"
                >
                  {CAFE_INFO.contact.phoneDisplay}
                </a>
                <a
                  href={CAFE_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#E9B96E] hover:underline"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{CAFE_INFO.contact.instagramHandle}</span>
                </a>
              </div>
              <p className="mt-8 text-[11px] text-[#9E8F7D]">
                Preview 01 · Sunlit Denison · {CAFE_INFO.location.coordinates}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
