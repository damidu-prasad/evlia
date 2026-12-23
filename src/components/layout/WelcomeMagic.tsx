"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Star, Heart, Cloud, Sparkles } from "lucide-react";

/**
 * Lightweight, zero-blocking, 100% white-screen-proof welcome splash.
 * Uses pure CSS transitions + visibilitychange failsafe so returning to an idle tab
 * can NEVER leave an overlay stuck on screen.
 */
export function WelcomeMagic() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"hidden" | "showing" | "fading">("hidden");

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    try {
      if (sessionStorage.getItem("evlia_welcome_seen")) return;
      sessionStorage.setItem("evlia_welcome_seen", "1");
    } catch {
      return;
    }

    setPhase("showing");
    const fadeTimer = setTimeout(() => setPhase("fading"), 950);
    const hideTimer = setTimeout(() => setPhase("hidden"), 1450);

    // Failsafe: if the user switches tabs while splash is showing, immediately clear it
    const onVisChange = () => {
      if (document.hidden) setPhase("hidden");
    };
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [pathname]);

  if (phase === "hidden") return null;

  return (
    <div
      onClick={() => setPhase("hidden")}
      className={`fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-b from-blush-soft via-cream to-cream transition-opacity duration-500 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-label="Welcome to EVLIA"
    >
      <div className="pointer-events-none absolute left-[14%] top-[22%] animate-bounce text-amber-400">
        <Star size={24} fill="currentColor" />
      </div>
      <div className="pointer-events-none absolute right-[15%] top-[18%] animate-pulse text-white">
        <Cloud size={44} fill="currentColor" />
      </div>
      <div className="pointer-events-none absolute bottom-[22%] left-[20%] animate-pulse text-rose-400/80">
        <Heart size={22} fill="currentColor" />
      </div>
      <div className="pointer-events-none absolute bottom-[24%] right-[20%] animate-bounce text-brand/70">
        <Sparkles size={24} />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="rounded-full bg-white p-2 shadow-soft ring-8 ring-white/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="h-28 w-28 sm:h-32 sm:w-32 object-contain" />
        </div>
        <p className="mt-4 font-heading text-3xl font-bold text-brand sm:text-4xl">
          Soft Magic for Little Ones ✨
        </p>
        <p className="mt-1 text-xs font-medium text-cocoa/70">
          100% Baby-Safe Organic Clothing · Sri Lanka
        </p>
      </div>
    </div>
  );
}
