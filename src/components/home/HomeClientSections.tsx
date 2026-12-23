"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Gift,
  Star,
  ArrowRight,
  MessageCircle,
  Instagram,
  Camera,
  CheckCircle2,
  Box,
} from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { whatsappLink } from "@/lib/site";
import type { Product } from "@/types";

const FITON_STAGES = [
  {
    stage: "0–3M",
    pose: "Lying Newborn (~58 cm)",
    img: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg",
    note: "Soft open-weave swaddle & side-tie kimono drape for delicate newborns.",
  },
  {
    stage: "3–6M",
    pose: "Propped Infant (~65 cm)",
    img: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
    note: "Relaxed organic muslin romper showing gentle chest & diaper comfort.",
  },
  {
    stage: "6–12M",
    pose: "Sitting Baby (~72 cm)",
    img: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg",
    note: "Hand-smocked stretch chest & airy linen movement for active sitters.",
  },
  {
    stage: "1–2Y",
    pose: "Standing Toddler (~84 cm)",
    img: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg",
    note: "Full-stride play room with extra 3–4 months growth allowance.",
  },
];

const REVIEWS = [
  {
    name: "Dilani Perera",
    city: "Colombo 07",
    baby: "Baby Aarya (8M)",
    text: "The Real Baby Fit-On photos were spot on — no guessing! The organic muslin stays cool even in 32°C Colombo afternoons.",
    photo: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg",
  },
  {
    name: "Sanduni Jayasinghe",
    city: "Nugegoda",
    baby: "Baby Shenaya (10M)",
    text: "Ordered the Peach Blush smocked frock for her studio milestone shoot. Delivered same-day and wrapped like a luxury gift.",
    photo: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg",
  },
  {
    name: "Nethmi Silva",
    city: "Kandy",
    baby: "Gifted Newborn Box",
    text: "Used the AI Gift Box Builder with a Rs. 8,000 budget — EVLIA wrote my handwritten card and sent WhatsApp tracking straight to me!",
    photo: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg",
  },
];

export function HomeClientSections({ products }: { products: Product[] }) {
  const [spotlightIdx, setSpotlightIdx] = useState(1);
  const featured = products.filter((p) => p.isFeatured || p.isNewArrival).slice(0, 8);
  const activeFit = FITON_STAGES[spotlightIdx];

  return (
    <>
      {/* Featured / New Arrivals Mobile-Swipeable Carousel */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
              Fresh Studio Drops
            </p>
            <h2 className="font-heading text-3xl font-bold text-brand">
              Featured &amp; New Arrivals
            </h2>
          </div>
          <Link href="/shop" className="text-xs font-semibold text-brand hover:underline">
            Shop All ({products.length}) →
          </Link>
        </div>

        <div className="mt-6 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {featured.map((product) => (
            <div key={product.id} className="w-[75vw] shrink-0 snap-start sm:w-auto">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Real Baby Photo Preview Spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="overflow-hidden rounded-[2.25rem] border-2 border-white bg-gradient-to-br from-[#FFF4EC] via-white to-[#EEF5EE] p-6 shadow-soft md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="badge-trust">
                <Camera size={12} className="mr-1.5" />
                See Real Babies Wearing Every Outfit
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-brand sm:text-4xl">
                Pick Your Baby&apos;s Age &amp; See How It Looks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cocoa/80">
                No guessing sizes! Tap any baby age below to see how our soft cotton clothes fit on a real baby that exact age.
              </p>

              {/* Interactive Stage Switcher */}
              <div className="mt-5 flex flex-wrap gap-2">
                {FITON_STAGES.map((s, idx) => (
                  <button
                    key={s.stage}
                    type="button"
                    onClick={() => setSpotlightIdx(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      idx === spotlightIdx
                        ? "bg-brand text-white shadow-soft"
                        : "border border-blush bg-white text-brand hover:bg-blush-soft"
                    }`}
                  >
                    {s.stage}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-blush/60 bg-white/90 p-4 text-xs text-cocoa/80">
                <p className="font-semibold text-brand">{activeFit.pose}</p>
                <p className="mt-1">{activeFit.note}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/product/terracotta-organic-muslin-romper"
                  className="btn-primary text-xs"
                >
                  Open Fit-On Studio
                  <ArrowRight size={14} className="ml-1.5" />
                </Link>
                <Link
                  href="/product/terracotta-organic-muslin-romper?view=3d"
                  className="btn-secondary gap-1.5 text-xs"
                >
                  <Box size={14} />
                  Preview Optional 3D 360°
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="aspect-[3/4] overflow-hidden rounded-3xl border-4 border-white bg-blush-soft shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeFit.img}
                  alt={`EVLIA Real Baby Fit-On ${activeFit.stage}`}
                  className="h-full w-full object-cover transition-all duration-300"
                />
              </div>
              <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-brand shadow-sm">
                Stage: {activeFit.stage}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Gift Box Builder Teaser */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-blush/80 bg-white p-6 shadow-sm md:grid-cols-12 md:p-10">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-blush-soft/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg"
                alt="EVLIA Curated Organic Baby Gift Box"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-soft px-3 py-1 text-xs font-semibold text-brand">
              <Gift size={13} />
              AI Gift Box Stylist
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-brand sm:text-4xl">
              Build an Heirloom Baby Gift Box in 30 Seconds
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-cocoa/80">
              Shopping for a Baby Shower, Newborn Welcome, or 1st Birthday? Pick your budget and occasion — our AI Stylist matches in-stock organic outfits, adds an 8% bundle savings, and writes a heartfelt handwritten gift card note.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[4500, 7500, 10000, 15000].map((amt) => (
                <Link
                  key={amt}
                  href={`/ai-studio?tab=gift-box&budget=${amt}`}
                  className="rounded-full border border-blush bg-cream px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  Budget Rs. {amt.toLocaleString()}
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link href="/ai-studio?tab=gift-box" className="btn-primary gap-2 text-xs">
                <Sparkles size={15} />
                Launch AI Gift Box Builder
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews & Real Baby Gallery */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
            Loved Across Sri Lanka
          </p>
          <h2 className="mt-1 font-heading text-3xl font-bold text-brand sm:text-4xl">
            Real Parents &amp; Little EVLIA Moments
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-blush/60 bg-white shadow-sm"
            >
              <div className="h-44 overflow-hidden bg-blush-soft/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={rev.photo} alt={rev.baby} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-0.5 text-brand">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-brand" />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-cocoa/85">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-blush/40 pt-3 text-xs">
                  <div>
                    <p className="font-bold text-cocoa">{rev.name}</p>
                    <p className="text-[11px] text-cocoa/60">
                      {rev.city} · {rev.baby}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sage-dark">
                    <CheckCircle2 size={12} /> Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Feed Preview + Quick WhatsApp Banner */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* IG / FB Strip */}
          <div className="rounded-3xl border border-blush/60 bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Instagram size={18} className="text-brand" />
                <h3 className="font-heading text-2xl font-bold text-brand">@evlia.lk</h3>
              </div>
              <span className="text-xs text-cocoa/60">Daily Real Baby Lookbooks</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {[
                "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg",
                "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
                "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg",
                "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-accessories.jpg",
              ].map((src, i) => (
                <Link
                  key={i}
                  href="/shop"
                  className="aspect-square overflow-hidden rounded-xl bg-blush-soft/30"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`EVLIA community look ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick WhatsApp Order & Custom Request Banner */}
          <div className="flex flex-col justify-between rounded-3xl bg-brand p-6 text-cream shadow-soft lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-blush">
                <MessageCircle size={13} />
                Prefer Ordering on WhatsApp?
              </span>
              <h3 className="mt-3 font-heading text-3xl font-bold text-cream">
                Chat Directly with Our Colombo Studio
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-cream/85">
                Message us in English, Sinhala, or Singlish! Need an out-of-stock size, sibling matching set, or custom baby name embroidery? We handle it all with love.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappLink("Hi EVLIA! I'd like to place an order or ask about baby sizes.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:scale-105"
              >
                <MessageCircle size={15} />
                Order via WhatsApp
              </a>
              <Link
                href="/request"
                className="inline-flex items-center gap-1.5 rounded-full border border-blush/60 px-4 py-2.5 text-xs font-semibold text-cream hover:bg-white/10"
              >
                Request Custom Item
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
