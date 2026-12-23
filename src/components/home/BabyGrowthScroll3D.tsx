"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowRight, Sparkles, Footprints, Ruler } from "lucide-react";
import type { AgeStageKey } from "@/types";

interface GrowthStage {
  key: AgeStageKey;
  label: string;
  title: string;
  milestone: string;
  description: string;
  heightCm: number;
  weightKg: string;
  image: string;
  accentBg: string;
  ringColor: string;
  emoji: string;
  scaleFactor: number; // Visually grows taller from Newborn -> Walking Toddler!
  walkBounce: boolean;
}

const GROWTH_STAGES: GrowthStage[] = [
  {
    key: "0-3M",
    label: "0 – 3 Months",
    title: "Tiny Newborn Cuddles",
    milestone: "First breaths & dreamy sleep",
    description:
      "Ultra-soft open-weave organic swaddles & flat-open kimono rompers designed for delicate newborn skin.",
    heightCm: 58,
    weightKg: "3.0 – 5.8 kg",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg",
    accentBg: "#FDECE4",
    ringColor: "#FCCDB9",
    emoji: "🍼",
    scaleFactor: 0.78,
    walkBounce: false,
  },
  {
    key: "3-6M",
    label: "3 – 6 Months",
    title: "First Giggles & Kicks",
    milestone: "Tummy time & reaching out",
    description:
      "Breezy double-gauze cotton muslin rompers with extra diaper gusset room for happy kicking all day.",
    heightCm: 65,
    weightKg: "5.8 – 7.8 kg",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
    accentBg: "#FEF3DC",
    ringColor: "#F9D68A",
    emoji: "🧸",
    scaleFactor: 0.84,
    walkBounce: false,
  },
  {
    key: "6-12M",
    label: "6 – 12 Months",
    title: "Sitting Up & Smiling Bright",
    milestone: "Crawling & curious hands",
    description:
      "Hand-smocked organic linen frocks and stretchy sunlit rompers built for sitting, crawling, and 1st photoshoots.",
    heightCm: 74,
    weightKg: "7.8 – 10.2 kg",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg",
    accentBg: "#EBF5ED",
    ringColor: "#A8CFAF",
    emoji: "🌼",
    scaleFactor: 0.9,
    walkBounce: false,
  },
  {
    key: "1-2Y",
    label: "1 – 2 Years",
    title: "Wobbly First Steps!",
    milestone: "Walking & exploring the world",
    description:
      "Feather-light two-piece linen sets with gentle no-pinch waistbands made for those magical first walking steps!",
    heightCm: 84,
    weightKg: "10.2 – 13.0 kg",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg",
    accentBg: "#FCEAF0",
    ringColor: "#F7B6CA",
    emoji: "👣",
    scaleFactor: 0.96,
    walkBounce: true,
  },
  {
    key: "2-3Y",
    label: "2 – 3 Years",
    title: "Happy Little Explorer",
    milestone: "Running, twirling & big adventures",
    description:
      "Durable heirloom organic play sets & festive outfits with generous growth room for active Sri Lankan sunshine.",
    heightCm: 94,
    weightKg: "13.0 – 15.8 kg",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-festive-baby.jpg",
    accentBg: "#EAF4FB",
    ringColor: "#9FD1F2",
    emoji: "🦋",
    scaleFactor: 1.03,
    walkBounce: true,
  },
];

export function BabyGrowthScroll3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0 });
  const [footstepCount, setFootstepCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  // 3D depth transforms driven smoothly by scroll position
  const stageRotateY = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [-10, 8, -7, 9, 0]);
  const stageRotateX = useTransform(smoothProgress, [0, 0.5, 1], [6, -3, 4]);
  const babyScale = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0.8, 0.86, 0.92, 0.98, 1.04]);
  const heightCmDisplay = useTransform(smoothProgress, [0, 1], [58, 94]);
  const rulerBarHeight = useTransform(heightCmDisplay, [58, 94], ["22%", "100%"]);
  const walkerX = useTransform(smoothProgress, [0, 1], ["4%", "92%"]);
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  const [liveHeightCm, setLiveHeightCm] = useState(58);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      GROWTH_STAGES.length - 1,
      Math.max(0, Math.floor(latest * GROWTH_STAGES.length))
    );
    setActiveIndex(idx);
    setLiveHeightCm(Math.round(58 + latest * 36));
    setFootstepCount(Math.min(10, Math.floor(latest * 11)));
  });

  // Gentle auto-tilt reset when leaving stage
  useEffect(() => {
    const onResize = () => setMouseTilt({ rx: 0, ry: 0 });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function jumpToStage(idx: number) {
    setActiveIndex(idx);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 40) {
      const targetTop = window.scrollY + rect.top + (idx / (GROWTH_STAGES.length - 1)) * scrollable;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }

  function handleStageMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ rx: -y * 12, ry: x * 14 });
  }

  const current = GROWTH_STAGES[activeIndex];

  return (
    <section
      ref={containerRef}
      aria-label="Watch Your Baby Grow 3D Scroll Story"
      className="relative mx-auto max-w-6xl px-4 py-8 md:h-[260vh]"
    >
      {/* Sticky 3D Cinema Stage */}
      <div className="md:sticky md:top-20">
        <div
          onMouseMove={handleStageMouseMove}
          onMouseLeave={() => setMouseTilt({ rx: 0, ry: 0 })}
          style={{
            background: `radial-gradient(circle at 20% 20%, ${current.accentBg} 0%, #FFFFFF 55%, #FFFDFB 100%)`,
            transition: "background 500ms ease",
          }}
          className="relative overflow-hidden rounded-[2.25rem] border-2 border-white p-5 shadow-soft sm:p-8 lg:p-10"
        >
          {/* Floating 3D Orbiting Decorative Ring (rotates as you scroll!) */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: ringRotate, borderColor: current.ringColor }}
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[18px] border-dashed opacity-35"
          />
          <motion.div
            aria-hidden="true"
            style={{ rotate: ringRotate }}
            className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border-[14px] border-blush/30"
          />

          {/* Top Header + Scroll Cue */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold text-brand shadow-sm">
                <Sparkles size={13} className="text-amber-500" />
                Interactive 3D Growth Journey · Scroll Down to Watch Baby Grow!
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-brand sm:text-4xl">
                Growing Up Softly with EVLIA
              </h2>
            </div>

            {/* Live Growing Height Meter Pill */}
            <div className="flex items-center gap-2.5 rounded-2xl border border-blush/70 bg-white/95 px-4 py-2.5 shadow-sm">
              <Ruler size={18} className="text-brand" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-cocoa/60">
                  Baby Height
                </p>
                <p className="font-heading text-2xl font-bold leading-none text-brand">
                  ~{liveHeightCm} cm
                </p>
              </div>
            </div>
          </div>

          {/* Center 3D Stage Grid */}
          <div className="relative z-10 mt-6 grid items-center gap-8 lg:grid-cols-12">
            {/* LEFT: Interactive 3D Growing Baby Showcase + Live Height Ruler */}
            <div className="flex items-center justify-center gap-4 lg:col-span-6">
              {/* Vertical Animated Nursery Height Chart Ruler */}
              <div className="hidden h-[360px] w-14 flex-col items-center justify-between rounded-2xl border border-blush/70 bg-white/90 py-3 text-[10px] font-bold text-cocoa/65 shadow-sm sm:flex">
                <span>95 cm</span>
                <div className="relative my-2 h-full w-2.5 overflow-hidden rounded-full bg-blush-soft">
                  <motion.div
                    style={{ height: rulerBarHeight }}
                    className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-brand to-amber-400"
                  />
                </div>
                <span>55 cm</span>
              </div>

              {/* 3D Perspective Stage Pedestal */}
              <div
                style={{ perspective: "1300px" }}
                className="relative flex h-[370px] w-full max-w-[330px] items-end justify-center sm:h-[400px]"
              >
                {/* Soft 3D Ground Shadow Disk */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 h-8 w-56 rounded-full bg-brand/15 blur-md"
                />

                {/* 3D Floating & Physically Growing Real Baby Portrait Card */}
                <motion.div
                  style={{
                    rotateY: stageRotateY,
                    rotateX: stageRotateX,
                    scale: babyScale,
                    transformStyle: "preserve-3d",
                  }}
                  animate={
                    current.walkBounce
                      ? {
                          y: [0, -10, 0, -8, 0],
                          rotateZ: [-1.5, 1.5, -1.5],
                        }
                      : {
                          y: [0, -6, 0],
                          rotateZ: 0,
                        }
                  }
                  transition={
                    current.walkBounce
                      ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="relative h-[340px] w-[265px] sm:h-[365px] sm:w-[285px]"
                >
                  <div
                    style={{
                      transform: `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`,
                      transition: "transform 180ms ease-out",
                      transformStyle: "preserve-3d",
                    }}
                    className="relative h-full w-full overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-[0_24px_50px_-14px_rgba(150,53,30,0.32)]"
                  >
                    {GROWTH_STAGES.map((st, idx) => (
                      <div
                        key={st.key}
                        className={`absolute inset-0 transition-all duration-500 ${
                          idx === activeIndex
                            ? "opacity-100 scale-100"
                            : "pointer-events-none opacity-0 scale-95"
                        }`}
                      >
                        <Image
                          src={st.image}
                          alt={`${st.title} — ${st.label}`}
                          fill
                          sizes="300px"
                          className="object-cover"
                        />
                      </div>
                    ))}

                    {/* Floating 3D Front Badge (lifts off surface in Z-space!) */}
                    <div
                      style={{ transform: "translateZ(30px)" }}
                      className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-brand shadow-md"
                    >
                      <span>{current.emoji}</span>
                      <span>{current.label}</span>
                    </div>

                    {/* Walking Steps Live Tag on 1-2Y & 2-3Y */}
                    {current.walkBounce && (
                      <motion.div
                        animate={{ scale: [1, 1.07, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 rounded-full bg-brand/95 px-3 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur"
                      >
                        <Footprints size={13} />
                        Taking Happy Steps!
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* RIGHT: Milestone Story Card & Instant Shop Link */}
            <div className="space-y-5 lg:col-span-6">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-blush/70 bg-white/95 p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blush-soft px-3 py-1 text-xs font-bold text-brand">
                    Stage {activeIndex + 1} of 5 · {current.label}
                  </span>
                  <span className="rounded-full bg-sage/25 px-3 py-1 text-xs font-bold text-sage-dark">
                    {current.weightKg}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-3xl font-bold text-brand sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-cocoa/60">
                  {current.milestone}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-cocoa/85">
                  {current.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/shop?age=${current.key}`}
                    className="btn-primary gap-2 py-3 text-xs sm:text-sm"
                  >
                    Shop {current.label} Outfits
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/ai-studio?tab=size-advisor"
                    className="btn-secondary py-3 text-xs"
                  >
                    Check Exact Baby Size
                  </Link>
                </div>
              </motion.div>

              {/* Clickable Stage Switcher Pills (works great on Mobile + Desktop!) */}
              <div className="grid grid-cols-5 gap-1.5">
                {GROWTH_STAGES.map((st, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => jumpToStage(idx)}
                      className={`flex flex-col items-center rounded-2xl border-2 px-1 py-2 text-center transition-all ${
                        active
                          ? "border-brand bg-brand text-white shadow-soft scale-105"
                          : "border-blush/60 bg-white/90 text-cocoa hover:border-brand/50"
                      }`}
                    >
                      <span className="text-base">{st.emoji}</span>
                      <span className="mt-0.5 text-[10px] font-bold">{st.key}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Animated Walking Footsteps Runway synchronized to Scroll! */}
          <div className="relative z-10 mt-6 rounded-2xl border border-blush/60 bg-white/85 px-4 py-3">
            <div className="flex items-center justify-between text-[10px] font-bold text-cocoa/65">
              <span>🍼 Newborn (58 cm)</span>
              <span className="text-brand">👣 Scroll to walk &amp; grow!</span>
              <span>🦋 Little Explorer (94 cm)</span>
            </div>

            <div className="relative mt-2.5 h-6 overflow-hidden rounded-full bg-blush-soft/75">
              {/* Stepping Footprints Trail */}
              <div className="flex h-full items-center justify-around px-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className={`text-xs transition-all duration-300 ${
                      i <= footstepCount
                        ? "opacity-100 scale-110"
                        : "opacity-20 scale-75"
                    } ${i % 2 === 0 ? "-translate-y-0.5 rotate-45" : "translate-y-0.5 rotate-90"}`}
                  >
                    👣
                  </span>
                ))}
              </div>

              {/* Moving Glowing Little Walker Orb */}
              <motion.div
                style={{ left: walkerX }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs text-white shadow-soft"
              >
                {current.emoji}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
