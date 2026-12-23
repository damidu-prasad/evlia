"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { SeasonalEffectType } from "@/types";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  opacity: number;
  color: string;
  shape: "snow" | "petal" | "heart" | "confetti" | "star" | "sparkle";
  swayOffset: number;
}

const EFFECT_PALETTES: Record<Exclude<SeasonalEffectType, "none">, string[]> = {
  snow: ["#FFFFFF", "#EBF6FF", "#F5FAFF", "#DCEEFF"],
  avurudu: ["#F59E0B", "#E11D48", "#FBBF24", "#FB7185", "#FDE047"],
  petals: ["#F9A8D4", "#FCCDB9", "#A7F3D0", "#FDE68A", "#FBCFE8"],
  confetti: ["#F97316", "#EC4899", "#34D399", "#FBBF24", "#60A5FA", "#A78BFA"],
  stars: ["#F59E0B", "#FCCDB9", "#E5B567", "#F7C9B6"],
};

export function SeasonalEffectsOverlay({
  initialEffect,
}: {
  initialEffect: SeasonalEffectType;
}) {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [effect, setEffect] = useState<SeasonalEffectType>(initialEffect);

  // Listen for live theme/effect updates from Admin UI Customizer
  useEffect(() => {
    setEffect(initialEffect);
  }, [initialEffect]);

  useEffect(() => {
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<SeasonalEffectType>).detail;
      if (detail) setEffect(detail);
    };
    const onFocus = () => {
      fetch("/api/settings")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.settings?.appearance?.seasonalEffect) {
            setEffect(d.settings.appearance.seasonalEffect);
          }
        })
        .catch(() => {});
    };
    window.addEventListener("evlia-effect-change", onCustom);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("evlia-effect-change", onCustom);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    if (effect === "none") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const isMobile = width < 640;
    const count =
      effect === "snow"
        ? isMobile
          ? 42
          : 78
        : effect === "stars"
        ? isMobile
          ? 18
          : 28
        : isMobile
        ? 26
        : 46;

    const palette = EFFECT_PALETTES[effect];

    const makeParticle = (randomY: boolean): Particle => {
      const shape: Particle["shape"] =
        effect === "snow"
          ? "snow"
          : effect === "avurudu"
          ? Math.random() > 0.35
            ? "petal"
            : "sparkle"
          : effect === "petals"
          ? Math.random() > 0.35
            ? "petal"
            : "heart"
          : effect === "confetti"
          ? "confetti"
          : "star";

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.65,
        vy:
          effect === "snow"
            ? 0.75 + Math.random() * 1.45
            : effect === "stars"
            ? 0.25 + Math.random() * 0.55
            : 0.9 + Math.random() * 1.35,
        size:
          effect === "snow"
            ? 3.2 + Math.random() * 5.2
            : effect === "stars"
            ? 3.5 + Math.random() * 4.5
            : 5.5 + Math.random() * 6.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.035,
        opacity:
          effect === "snow"
            ? 0.55 + Math.random() * 0.4
            : effect === "stars"
            ? 0.35 + Math.random() * 0.45
            : 0.65 + Math.random() * 0.3,
        color: palette[Math.floor(Math.random() * palette.length)],
        shape,
        swayOffset: Math.random() * Math.PI * 2,
      };
    };

    const particles: Particle[] = Array.from({ length: count }, () => makeParticle(true));
    let frame = 0;
    let rafId = 0;

    function drawStar(c: CanvasRenderingContext2D, r: number) {
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        c.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.35), Math.sin(a + Math.PI / 4) * (r * 0.35));
      }
      c.closePath();
      c.fill();
    }

    function drawSnowflake(c: CanvasRenderingContext2D, r: number) {
      // Soft glowing snow dot + delicate 6-spoke crystal for bigger flakes
      c.beginPath();
      c.arc(0, 0, r * 0.52, 0, Math.PI * 2);
      c.fill();
      if (r > 5.2) {
        c.lineWidth = 1.1;
        c.strokeStyle = c.fillStyle as string;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * 1.15);
          c.stroke();
        }
      }
    }

    function drawHeart(c: CanvasRenderingContext2D, s: number) {
      c.beginPath();
      c.moveTo(0, s * 0.3);
      c.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s * 1.1, 0, -s * 0.35);
      c.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.4, 0, s * 0.3);
      c.fill();
    }

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return; // Zero CPU when tab is backgrounded!

      frame += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(frame + p.swayOffset) * 0.65;
        p.rot += p.vRot;

        if (p.y > height + 24) {
          particles[i] = makeParticle(false);
          continue;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.shape === "snow") {
          ctx.shadowColor = "rgba(180, 215, 255, 0.7)";
          ctx.shadowBlur = 6;
          drawSnowflake(ctx, p.size);
        } else if (p.shape === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.9, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "heart") {
          drawHeart(ctx, p.size * 0.7);
        } else if (p.shape === "confetti") {
          ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.65);
        } else {
          drawStar(ctx, p.size);
        }
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [effect, pathname]);

  if (pathname?.startsWith("/admin") || effect === "none") return null;

  return (
    <>
      {/* Christmas delicate top warm fairy lights garland when snow mode is active! */}
      {effect === "snow" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex justify-around px-2 pt-0.5"
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              style={{
                animationDelay: `${(i % 4) * 0.45}s`,
                backgroundColor:
                  i % 4 === 0
                    ? "#FDE047"
                    : i % 4 === 1
                    ? "#FB7185"
                    : i % 4 === 2
                    ? "#6EE7B7"
                    : "#BAE6FD",
              }}
              className="h-2 w-2 animate-pulse rounded-full shadow-[0_0_8px_currentColor]"
            />
          ))}
        </div>
      )}

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      />
    </>
  );
}
