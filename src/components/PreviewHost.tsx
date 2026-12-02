"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { CateringDrawer, type DrawerTheme } from "@/components/CateringDrawer";
import { PreviewSwitcher, type PreviewId } from "@/components/PreviewSwitcher";
import { Preview1Sunlit } from "@/prototypes/Preview1Sunlit";
import { Preview2Lantern } from "@/prototypes/Preview2Lantern";
import { Preview3Radiance } from "@/prototypes/Preview3Radiance";

const PREVIEW_THEMES: Record<PreviewId, DrawerTheme> = {
  1: "sunlit",
  2: "lantern",
  3: "radiance",
};

const PREVIEW_EVENT = "salt-light-preview-change";

function subscribePreview(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(PREVIEW_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(PREVIEW_EVENT, callback);
  };
}

function getPreviewSnapshot(): PreviewId {
  const param = Number(new URLSearchParams(window.location.search).get("preview"));
  if (param === 1 || param === 2 || param === 3) {
    return param;
  }
  return 1;
}

function getServerPreviewSnapshot(): PreviewId {
  return 1;
}

export function PreviewHost() {
  const activePreview = useSyncExternalStore(
    subscribePreview,
    getPreviewSnapshot,
    getServerPreviewSnapshot
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerOption, setDrawerOption] = useState<string | undefined>(undefined);

  const handleSelectPreview = useCallback((id: PreviewId) => {
    const url = new URL(window.location.href);
    url.searchParams.set("preview", String(id));
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(PREVIEW_EVENT));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Keyboard shortcuts 1, 2, 3 for instant comparison (ignored when typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "1") handleSelectPreview(1);
      if (e.key === "2") handleSelectPreview(2);
      if (e.key === "3") handleSelectPreview(3);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSelectPreview]);

  const handleOpenCatering = useCallback((defaultOption?: string) => {
    setDrawerOption(defaultOption);
    setDrawerOpen(true);
  }, []);

  return (
    <>
      <main>
        {activePreview === 1 && (
          <Preview1Sunlit onOpenCatering={handleOpenCatering} />
        )}
        {activePreview === 2 && (
          <Preview2Lantern onOpenCatering={handleOpenCatering} />
        )}
        {activePreview === 3 && (
          <Preview3Radiance onOpenCatering={handleOpenCatering} />
        )}
      </main>

      <PreviewSwitcher active={activePreview} onSelect={handleSelectPreview} />

      <CateringDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        defaultOption={drawerOption}
        theme={PREVIEW_THEMES[activePreview]}
      />
    </>
  );
}
