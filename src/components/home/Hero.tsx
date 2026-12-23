"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Heart, Star, Cloud, Sun } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import type { StorefrontAppearance } from "@/types";

const PLAYFUL_BUBBLES = [
  { id: 1, x: "6%", y: "14%", size: 46, bg: "bg-amber-200/50", delay: 0 },
  { id: 2, x: "44%", y: "10%", size: 34, bg: "bg-blush/60", delay: 0.8 },
  { id: 3, x: "90%", y: "18%", size: 52, bg: "bg-sage/40", delay: 1.4 },
  { id: 4, x: "48%", y: "78%", size: 38, bg: "bg-rose-200/50", delay: 0.4 },
  { id: 5, x: "14%", y: "80%", size: 30, bg: "bg-sky-200/45", delay: 1.1 },
];

export function Hero({ appearance }: { appearance: StorefrontAppearance }) {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);
  const isDataUrl = appearance.heroImage?.startsWith("data:");

  function popBubble(id: number) {
    setPoppedIds((prev) => [...prev, id]);
    setTimeout(() => {
      setPoppedIds((prev) => prev.filter((x) => x !== id));
    }, 2400);
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${appearance.blushSoftHex} 0%, ${appearance.creamHex} 100%)`,
      }}
    >
      {/* Dreamy pastel sunrise glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blush/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-sage/30 blur-3xl"
      />

      {/* Interactive playful floating pastel bubbles (toggleable from Admin!) */}
      {appearance.enablePlayfulBubbles &&
        PLAYFUL_BUBBLES.map((b) => {
          const isPopped = poppedIds.includes(b.id);
          return (
            <div
              key={b.id}
              style={{ left: b.x, top: b.y }}
              className="absolute z-10 hidden sm:block"
            >
              <AnimatePresence mode="wait">
                {!isPopped ? (
                  <motion.button
                    key="bubble"
                    type="button"
                    onClick={() => popBubble(b.id)}
                    aria-label="Playful floating bubble"
                    title="Tap me!"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 0.9,
                      y: [0, -14, 0],
                    }}
                    exit={{ scale: 1.7, opacity: 0, transition: { duration: 0.25 } }}
                    transition={{
                      y: { duration: 4.5 + b.delay, repeat: Infinity, ease: "easeInOut" },
                      scale: { duration: 0.35 },
                    }}
                    whileHover={{ scale: 1.18 }}
                    whileTap={{ scale: 0.85 }}
                    style={{ width: b.size, height: b.size }}
                    className={`flex items-center justify-center rounded-full border border-white/80 ${b.bg} shadow-sm backdrop-blur-sm`}
                  >
                    <span className="h-2 w-2 -translate-x-1.5 -translate-y-1.5 rounded-full bg-white/90" />
                  </motion.button>
                ) : (
                  <motion.div
                    key="spark"
                    initial={{ scale: 0.4, opacity: 1 }}
                    animate={{ scale: 1.4, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="pointer-events-none text-brand"
                  >
                    <Sparkles size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

      {/* Gentle twinkling stars & drifting clouds */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -9, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[28%] top-8 text-amber-400/75"
      >
        <Star size={18} fill="currentColor" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[24%] top-6 text-white/90"
      >
        <Cloud size={44} fill="currentColor" />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 md:grid-cols-2 md:pb-24 md:pt-14">
        {/* Left copy driven LIVE by Admin UI Studio */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white/95 px-4 py-1.5 text-xs font-bold text-brand shadow-sm">
            <Sun size={14} className="text-amber-500" />
            {appearance.heroBadge}
          </span>

          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.06] text-brand sm:text-5xl lg:text-[3.7rem]">
            {appearance.heroHeadline}
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-cocoa/85 sm:text-base">
            {appearance.heroSubtext}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/shop" className="btn-primary gap-2 px-7 py-3.5 text-sm shadow-soft">
              {appearance.heroCtaText}
              <ArrowRight size={16} />
            </Link>
            <Link href="/ai-studio" className="btn-secondary gap-2 px-6 py-3.5 text-sm">
              <Sparkles size={15} className="text-amber-500" />
              Find My Baby&apos;s Size
            </Link>
          </div>

          <div className="mt-7 grid max-w-md grid-cols-3 gap-2 text-center">
            {[
              { emoji: "🚚", label: "Islandwide Delivery" },
              { emoji: "💵", label: "Cash on Delivery" },
              { emoji: "🌿", label: "100% Soft Cotton" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/90 bg-white/80 px-2.5 py-2.5 text-[11px] font-bold text-cocoa shadow-sm backdrop-blur"
              >
                <span className="block text-base">{item.emoji}</span>
                <span className="mt-0.5 block leading-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Fast Priority Real Baby Photo with interactive 3D Tilt & Sunlit Glare */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-2 -rotate-3 rounded-[2.4rem] bg-gradient-to-tr from-blush via-blush-soft to-sage/45 opacity-85"
          />

          <Tilt3DCard maxTilt={8} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] border-[6px] border-white bg-blush-soft shadow-soft">
              {isDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={appearance.heroImage}
                  alt={appearance.heroHeadline}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={appearance.heroImage || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg"}
                  alt={appearance.heroHeadline}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              )}

              <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-brand shadow-md">
                <Heart size={13} className="fill-rose-400 text-rose-400" />
                Real Baby Photo
              </div>
            </div>
          </Tilt3DCard>

          <Link
            href="/product/terracotta-organic-muslin-romper"
            className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-white bg-white/95 px-4 py-3 shadow-soft backdrop-blur transition-transform hover:-translate-y-0.5 sm:left-6 sm:right-auto sm:w-80"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-sage-dark">
                Bestseller · Ages 0–3M to 1–2Y
              </p>
              <p className="font-heading text-lg font-bold text-brand">
                Terracotta Organic Romper
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white">
              Rs. 3,450
            </span>
          </Link>
        </div>
      </div>

      {/* Soft Cloud Wave Divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-full sm:h-14"
          preserveAspectRatio="none"
        >
          <path
            d="M0 36C120 72 240 0 360 28C480 56 600 68 720 34C840 0 960 62 1080 38C1200 14 1320 58 1440 26V72H0V36Z"
            fill={appearance.creamHex || "#FFFDF7"}
          />
        </svg>
      </div>
    </section>
  );
}
