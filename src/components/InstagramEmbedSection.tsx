"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Heart, Instagram, Sparkles, X } from "lucide-react";
import {
  CAFE_INFO,
  INSTAGRAM_CURATED_POSTS,
  INSTAGRAM_POST_URLS,
  type InstagramGalleryItem,
} from "@/data/cafe";
import { assetPath } from "@/lib/assets";
import { EditorialReveal, UI_EASE_OUT } from "@/components/MotionPrimitives";

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

export type GalleryTheme = "sunlit" | "lantern" | "radiance";

interface InstagramEmbedSectionProps {
  theme: GalleryTheme;
  sectionId?: string;
}

const THEME_STYLES: Record<
  GalleryTheme,
  {
    sectionBg: string;
    eyebrow: string;
    heading: string;
    subtext: string;
    cardBg: string;
    cardBorder: string;
    pillActive: string;
    pillIdle: string;
    ctaBtn: string;
    embedFrame: string;
    modalBg: string;
    modalText: string;
    muted: string;
  }
> = {
  sunlit: {
    sectionBg: "bg-[#F3ECE0] text-[#231B15]",
    eyebrow: "text-[#B67622]",
    heading: "text-[#231B15]",
    subtext: "text-[#5C4B3E]",
    cardBg: "bg-[#FBF8F3]",
    cardBorder: "border-[#E3D7C5]",
    pillActive: "bg-[#231B15] text-[#FBF8F3]",
    pillIdle: "bg-[#FBF8F3] text-[#5C4B3E] border border-[#DFD2BE] hover:border-[#231B15]/40",
    ctaBtn: "bg-[#231B15] text-[#FBF8F3] hover:bg-[#382C22]",
    embedFrame: "bg-[#FBF8F3] border-[#E3D7C5]",
    modalBg: "bg-[#FBF8F3] text-[#231B15]",
    modalText: "text-[#4D3E33]",
    muted: "text-[#7A6858]",
  },
  lantern: {
    sectionBg: "bg-[#F5F1E9] text-[#1F2E33]",
    eyebrow: "text-[#C86D4B]",
    heading: "text-[#1F2E33]",
    subtext: "text-[#52646B]",
    cardBg: "bg-[#FDFCF9]",
    cardBorder: "border-[#E2DBD0]",
    pillActive: "bg-[#1F2E33] text-[#FDFCF9]",
    pillIdle: "bg-[#FDFCF9] text-[#52646B] border border-[#DDD5C8] hover:border-[#1F2E33]/40",
    ctaBtn: "bg-[#C86D4B] text-[#FDFCF9] hover:bg-[#B25C3C]",
    embedFrame: "bg-[#FDFCF9] border-[#E2DBD0]",
    modalBg: "bg-[#FDFCF9] text-[#1F2E33]",
    modalText: "text-[#42555C]",
    muted: "text-[#6D7E84]",
  },
  radiance: {
    sectionBg: "bg-[#120E0C] text-[#F5EFE6]",
    eyebrow: "text-[#DDA14A]",
    heading: "text-[#F5EFE6]",
    subtext: "text-[#C5B6A2]",
    cardBg: "bg-[#1C1612]",
    cardBorder: "border-[#322720]",
    pillActive: "bg-[#DDA14A] text-[#16120F]",
    pillIdle: "bg-[#1C1612] text-[#C5B6A2] border border-[#322720] hover:border-[#DDA14A]/50",
    ctaBtn: "bg-[#DDA14A] text-[#16120F] hover:bg-[#EBB463]",
    embedFrame: "bg-[#1C1612] border-[#322720]",
    modalBg: "bg-[#1B1511] text-[#F5EFE6]",
    modalText: "text-[#D3C5B4]",
    muted: "text-[#9C8D7B]",
  },
};

export function InstagramEmbedSection({
  theme,
  sectionId = "instagram",
}: InstagramEmbedSectionProps) {
  const s = THEME_STYLES[theme];
  const hasIndividualPosts = INSTAGRAM_POST_URLS.length > 0;
  const [viewMode, setViewMode] = useState<"combined" | "embed">("combined");
  const [selectedPost, setSelectedPost] = useState<InstagramGalleryItem | null>(null);

  // Load Instagram's official embed.js once and process embeds whenever this section renders or switches view.
  useEffect(() => {
    const processEmbeds = () => {
      if (window.instgrm?.Embeds) {
        window.instgrm.Embeds.process();
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]'
    );

    if (existingScript) {
      // Allow DOM to commit before processing blockquotes
      const t = window.setTimeout(processEmbeds, 80);
      return () => window.clearTimeout(t);
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, [theme, viewMode]);

  // Close lightbox on Escape
  useEffect(() => {
    if (!selectedPost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedPost]);

  return (
    <section id={sectionId} className={`py-20 sm:py-28 ${s.sectionBg}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <EditorialReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${s.eyebrow}`}>
                <Instagram className="h-3.5 w-3.5" />
                <span>Fresh from {CAFE_INFO.contact.instagramHandle}</span>
              </div>
              <h2 className={`mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl ${s.heading}`}>
                Morning light, pours &amp; plates from our feed.
              </h2>
              <p className={`mt-3 text-base leading-relaxed ${s.subtext}`}>
                Follow along for daily cabinet bakes, Botero pours, kids&apos; corner moments, and
                homemade Kingston catering spreads — wired directly to our official Instagram embed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex rounded-full p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode("combined")}
                  className={`tactile-press rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    viewMode === "combined" ? s.pillActive : s.pillIdle
                  }`}
                >
                  Gallery + Live Embed
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("embed")}
                  className={`tactile-press rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    viewMode === "embed" ? s.pillActive : s.pillIdle
                  }`}
                >
                  Official IG Embed Only
                </button>
              </div>
              <a
                href={CAFE_INFO.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`tactile-press inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition ${s.ctaBtn}`}
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </EditorialReveal>

        {/* Main Content Area: Official Instagram Embed + Curated Gallery */}
        {hasIndividualPosts ? (
          /* When specific instagram.com/p/... URLs are added to INSTAGRAM_POST_URLS in src/data/cafe.ts */
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSTAGRAM_POST_URLS.map((postUrl) => (
              <div
                key={postUrl}
                className={`overflow-hidden rounded-3xl border p-3 ${s.embedFrame}`}
              >
                <blockquote
                  className="instagram-media"
                  data-instgrm-captioned=""
                  data-instgrm-permalink={`${postUrl.replace(/\/?$/, "/")}?utm_source=ig_embed`}
                  data-instgrm-version="14"
                  style={{
                    margin: "0 auto",
                    width: "100%",
                    minWidth: "260px",
                    borderRadius: "16px",
                  }}
                >
                  <a
                    href={postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block p-6 text-center text-sm underline ${s.subtext}`}
                  >
                    View this post on Instagram ({CAFE_INFO.contact.instagramHandle})
                  </a>
                </blockquote>
              </div>
            ))}
          </div>
        ) : viewMode === "embed" ? (
          /* Official Instagram Profile Embed focused view */
          <div className="mt-12 flex flex-col items-center">
            <div
              className={`w-full max-w-[540px] overflow-hidden rounded-3xl border p-4 shadow-sm ${s.embedFrame}`}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={`${CAFE_INFO.contact.instagramUrl}/?utm_source=ig_embed`}
                data-instgrm-version="14"
                style={{
                  margin: "0 auto",
                  width: "100%",
                  minWidth: "280px",
                  maxWidth: "540px",
                  borderRadius: "18px",
                }}
              >
                <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
                  <Instagram className={`h-8 w-8 ${s.eyebrow}`} />
                  <p className={`font-serif text-lg font-medium ${s.heading}`}>
                    {CAFE_INFO.contact.instagramHandle}
                  </p>
                  <a
                    href={CAFE_INFO.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tactile-press inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${s.ctaBtn}`}
                  >
                    <span>Open Instagram Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </blockquote>
            </div>
            <p className={`mt-4 max-w-md text-center text-xs ${s.muted}`}>
              Tip: Add individual <code className="font-mono">instagram.com/p/...</code> URLs to{" "}
              <code className="font-mono">INSTAGRAM_POST_URLS</code> in{" "}
              <code className="font-mono">src/data/cafe.ts</code> to pin specific posts into a
              multi-column embed grid.
            </p>
          </div>
        ) : (
          /* Combined View: Official Live Instagram Profile Embed + 2x2 Curated Café Feed Grid */
          <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left: Official Live Instagram Profile Embed */}
            <div
              className={`lg:col-span-5 overflow-hidden rounded-3xl border p-4 ${s.embedFrame}`}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${s.eyebrow}`}>
                  <Sparkles className="h-3.5 w-3.5" />
                  Official Live Profile Embed
                </span>
                <a
                  href={CAFE_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-xs font-medium underline underline-offset-4 ${s.muted}`}
                >
                  Open app
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white">
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={`${CAFE_INFO.contact.instagramUrl}/?utm_source=ig_embed`}
                  data-instgrm-version="14"
                  style={{
                    margin: "0 auto",
                    width: "100%",
                    minWidth: "260px",
                    maxWidth: "540px",
                  }}
                >
                  <div className="flex flex-col items-center justify-center gap-3 p-8 text-center text-[#231B15]">
                    <Instagram className="h-7 w-7 text-[#C86D4B]" />
                    <p className="font-serif text-base font-semibold">
                      {CAFE_INFO.contact.instagramHandle}
                    </p>
                    <p className="text-xs text-[#6B5A4E]">
                      17 Denison St, Kingston TAS · Botero Coffee &amp; Family Café
                    </p>
                    <a
                      href={CAFE_INFO.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#231B15] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <span>View on Instagram</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </blockquote>
              </div>
            </div>

            {/* Right: 2x2 Styled Café Feed Showcase (Interactive Lightbox) */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
              {INSTAGRAM_CURATED_POSTS.map((post, idx) => (
                <motion.button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: UI_EASE_OUT }}
                  className={`group tactile-press relative overflow-hidden rounded-3xl border text-left ${s.cardBg} ${s.cardBorder}`}
                >
                  <div className="relative aspect-square w-full overflow-hidden">
                    <img
                      src={assetPath(post.image)}
                      alt={post.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-80 transition group-hover:opacity-95" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      {post.tag}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="line-clamp-2 text-xs leading-snug text-white/95 sm:text-[13px]">
                        {post.caption}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-white/80">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="h-3 w-3 fill-white/90 text-white" />
                          {post.likes}
                        </span>
                        <span>{post.dateLabel}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Curated Feed Tiles */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Instagram moment preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.24, ease: UI_EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className={`relative grid w-full max-w-3xl overflow-hidden rounded-3xl border shadow-2xl md:grid-cols-2 ${s.modalBg} ${s.cardBorder}`}
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close photo preview"
                className="tactile-press absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/75"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-square w-full overflow-hidden bg-black/10">
                <img
                  src={assetPath(selectedPost.image)}
                  alt={selectedPost.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2">
                    <Instagram className={`h-4 w-4 ${s.eyebrow}`} />
                    <span className="text-xs font-semibold tracking-wide">
                      {CAFE_INFO.contact.instagramHandle}
                    </span>
                  </div>
                  <p className={`mt-4 text-sm leading-relaxed sm:text-base ${s.modalText}`}>
                    {selectedPost.caption}
                  </p>
                  <p className={`mt-3 text-xs ${s.muted}`}>
                    {selectedPost.dateLabel} · {selectedPost.likes} likes · 17 Denison St, Kingston
                  </p>
                </div>

                <a
                  href={selectedPost.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`tactile-press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide ${s.ctaBtn}`}
                >
                  <span>Visit {CAFE_INFO.contact.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
