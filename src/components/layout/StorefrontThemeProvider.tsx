"use client";

import { useEffect } from "react";
import { hexToRgbTriplet } from "@/lib/themes";
import type { StorefrontAppearance } from "@/types";

export function applyAppearanceVars(appearance: StorefrontAppearance) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--evlia-brand", hexToRgbTriplet(appearance.brandHex, "158 53 32"));
  root.style.setProperty(
    "--evlia-brand-dark",
    hexToRgbTriplet(appearance.brandDarkHex, "130 41 26")
  );
  root.style.setProperty("--evlia-blush", hexToRgbTriplet(appearance.blushHex, "248 200 180"));
  root.style.setProperty(
    "--evlia-blush-soft",
    hexToRgbTriplet(appearance.blushSoftHex, "252 230 220")
  );
  root.style.setProperty("--evlia-cream", hexToRgbTriplet(appearance.creamHex, "255 253 251"));
  root.style.setProperty("--evlia-sage", hexToRgbTriplet(appearance.sageHex, "138 168 144"));
  if (typeof window !== "undefined" && appearance.seasonalEffect) {
    window.dispatchEvent(
      new CustomEvent("evlia-effect-change", { detail: appearance.seasonalEffect })
    );
  }
}

export function StorefrontThemeProvider({
  initialAppearance,
}: {
  initialAppearance: StorefrontAppearance;
}) {
  useEffect(() => {
    applyAppearanceVars(initialAppearance);

    // Re-sync cleanly if user returns to tab after editing theme in another tab
    const onFocus = () => {
      fetch("/api/settings")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.settings?.appearance) {
            applyAppearanceVars(data.settings.appearance);
          }
        })
        .catch(() => {});
    };

    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [initialAppearance]);

  return null;
}
