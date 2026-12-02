"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { CAFE_INFO } from "@/data/cafe";

export const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;
export const UI_EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: UI_EASE_OUT }}>
      {children}
    </MotionConfig>
  );
}

export function MaskLine({
  children,
  delay = 0,
  className = "",
  inViewTrigger = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  inViewTrigger?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();
  const shouldShow = inViewTrigger ? isInView : true;

  return (
    <span
      ref={ref}
      className={`block overflow-hidden pb-[0.16em] -mb-[0.16em] ${className}`}
    >
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: "110%" }}
        animate={
          shouldShow
            ? { opacity: 1, y: "0%" }
            : reduce
              ? { opacity: 0 }
              : { opacity: 0, y: "110%" }
        }
        transition={{
          duration: reduce ? 0.3 : 0.72,
          delay: reduce ? 0 : delay,
          ease: LUXURY_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function EditorialReveal({
  children,
  delay = 0,
  distance = 14,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: distance }}
      animate={
        isInView
          ? { opacity: 1, y: 0 }
          : reduce
            ? { opacity: 0 }
            : { opacity: 0, y: distance }
      }
      transition={{
        duration: reduce ? 0.28 : 0.62,
        delay: reduce ? 0 : delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ClipReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0.45, clipPath: "inset(6% 0% 0% 0% round 1.5rem)", scale: 0.985 }
      }
      animate={
        isInView
          ? { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.5rem)", scale: 1 }
          : reduce
            ? { opacity: 0 }
            : { opacity: 0.45, clipPath: "inset(6% 0% 0% 0% round 1.5rem)", scale: 0.985 }
      }
      transition={{
        duration: reduce ? 0.3 : 0.8,
        delay: reduce ? 0 : delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface KingstonStatus {
  isOpen: boolean;
  label: string;
  shortLabel: string;
}

function computeKingstonStatus(): KingstonStatus {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-AU", {
      timeZone: CAFE_INFO.location.timezone,
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 9);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const currentMinutes = hour * 60 + minute;

    const schedule = CAFE_INFO.hours.find((h) => h.weekdays.includes(weekday));

    if (
      schedule &&
      schedule.openMinutes >= 0 &&
      currentMinutes >= schedule.openMinutes &&
      currentMinutes < schedule.closeMinutes
    ) {
      return {
        isOpen: true,
        label: "Open now in Kingston · until 2:00 PM",
        shortLabel: "Open until 2 PM",
      };
    }

    if (schedule && schedule.openMinutes >= 0 && currentMinutes < schedule.openMinutes) {
      const openText = weekday === "Thu" ? "7:30 AM" : "8:00 AM";
      return {
        isOpen: false,
        label: `Opens today at ${openText} (Kingston)`,
        shortLabel: `Opens ${openText}`,
      };
    }

    if (weekday === "Fri" || weekday === "Sat" || weekday === "Sun") {
      return {
        isOpen: false,
        label: "Closed weekend · Reopens Mon 8:00 AM",
        shortLabel: "Mon 8:00 AM",
      };
    }

    const tomorrowText = weekday === "Wed" ? "Thu 7:30 AM" : "8:00 AM tomorrow";
    return {
      isOpen: false,
      label: `Closed · Brewing again ${tomorrowText}`,
      shortLabel: tomorrowText,
    };
  } catch {
    return {
      isOpen: true,
      label: "Kingston, TAS · Mon–Fri Mornings",
      shortLabel: "Mon–Fri",
    };
  }
}

export function LiveStatusBadge({
  theme = "sunlit",
  compact = false,
}: {
  theme?: "sunlit" | "lantern" | "radiance";
  compact?: boolean;
}) {
  const [status, setStatus] = useState<KingstonStatus>({
    isOpen: true,
    label: "17 Denison St, Kingston · Mon–Fri",
    shortLabel: "Mon–Fri",
  });

  useEffect(() => {
    const update = () => setStatus(computeKingstonStatus());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const styles = {
    sunlit: {
      wrap: "border-[#D4943A]/35 bg-[#FBF8F3]/90 text-[#231B15]",
      dotOpen: "bg-[#5D7463]",
      dotClosed: "bg-[#D4943A]",
    },
    lantern: {
      wrap: "border-[#1F2E33]/15 bg-[#FDFCF9]/85 text-[#1F2E33]",
      dotOpen: "bg-[#3F7A5B]",
      dotClosed: "bg-[#C86D4B]",
    },
    radiance: {
      wrap: "border-[#DDA14A]/35 bg-[#231B15]/80 text-[#F5EFE6]",
      dotOpen: "bg-[#88B896]",
      dotClosed: "bg-[#DDA14A]",
    },
  }[theme];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur-md ${styles.wrap}`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span
          aria-hidden="true"
          className={`absolute inline-flex h-full w-full rounded-full ${
            status.isOpen
              ? `animate-status-breathe ${styles.dotOpen}`
              : styles.dotClosed
          }`}
        />
        <span
          aria-hidden="true"
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? styles.dotOpen : styles.dotClosed
          }`}
        />
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em]">
        {compact ? status.shortLabel : status.label}
      </span>
    </span>
  );
}
