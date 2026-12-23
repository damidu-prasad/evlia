"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, ArrowRight, Sparkles } from "lucide-react";
import type { StorefrontAppearance } from "@/types";

export function SeasonalOfferBanner({ appearance }: { appearance: StorefrontAppearance }) {
  const [copied, setCopied] = useState(false);

  if (!appearance.showOfferBanner) return null;

  function copyCode() {
    if (!appearance.offerCode) return;
    navigator.clipboard?.writeText(appearance.offerCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6">
      <div
        className="relative overflow-hidden rounded-[2rem] border-2 border-white px-6 py-6 shadow-soft sm:px-8"
        style={{ backgroundColor: appearance.offerBgHex || "#FFE8DD" }}
      >
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <Sparkles size={12} /> {appearance.offerTag}
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand sm:text-3xl">
              {appearance.offerTitle}
            </h2>
            <p className="mt-1 text-xs font-medium text-cocoa/80 sm:text-sm">
              {appearance.offerSubtitle}
              {appearance.offerEndNote ? ` · ${appearance.offerEndNote}` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {appearance.offerCode && (
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-brand/60 bg-white px-4 py-2.5 text-xs font-bold text-brand shadow-sm transition-transform hover:scale-105"
              >
                <span>Code: {appearance.offerCode}</span>
                {copied ? <Check size={14} className="text-sage-dark" /> : <Copy size={14} />}
              </button>
            )}
            <Link href="/shop" className="btn-primary gap-1.5 py-2.5 text-xs">
              Shop Offer <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
