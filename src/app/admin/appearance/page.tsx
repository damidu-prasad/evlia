"use client";

import { useEffect, useState } from "react";
import {
  Palette,
  Sparkles,
  Save,
  CheckCircle2,
  Eye,
  Upload,
  Camera,
  Megaphone,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { SEASONAL_THEME_PRESETS } from "@/lib/themes";
import { applyAppearanceVars } from "@/components/layout/StorefrontThemeProvider";
import type { SeasonalEffectType, SeasonalThemeId, StorefrontAppearance, StoreSettings } from "@/types";

const SEASONAL_EFFECTS: {
  id: SeasonalEffectType;
  label: string;
  desc: string;
  emoji: string;
}[] = [
  { id: "snow", label: "Falling Snow & Lights", desc: "Soft Christmas snowflakes + twinkling garland", emoji: "❄️" },
  { id: "avurudu", label: "Avurudu Blossoms", desc: "Golden sun petals & Erabadu flowers", emoji: "🌺" },
  { id: "petals", label: "Pastel Petals & Hearts", desc: "Dreamy pink, peach & mint floating petals", emoji: "🌸" },
  { id: "confetti", label: "Festival Confetti", desc: "Colorful cheerful sale confetti", emoji: "🎉" },
  { id: "stars", label: "Gentle Nursery Stars", desc: "Subtle warm golden sparkles", emoji: "✨" },
  { id: "none", label: "No Falling Effect", desc: "Clean minimal screen", emoji: "☁️" },
];

const HERO_IMAGES = [
  { label: "Classic Terracotta Baby Hero", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg" },
  { label: "Avurudu Yellow Festive Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-festive-baby.jpg" },
  { label: "Pastel Mint & Peach Joyful Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg" },
  { label: "Luxury Baby Gift Box", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg" },
  { label: "Peach Blush Smocked Frock Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg" },
];

export default function AdminAppearancePage() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [appearance, setAppearance] = useState<StorefrontAppearance>(
    SEASONAL_THEME_PRESETS.classic
  );
  const [announcementText, setAnnouncementText] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setSettings(d.settings);
          setAnnouncementText(d.settings.announcementText || "");
          if (d.settings.appearance) {
            setAppearance(d.settings.appearance);
          }
        }
      })
      .catch(() => {});
  }, []);

  function applySeasonPreset(id: SeasonalThemeId) {
    const preset = SEASONAL_THEME_PRESETS[id];
    setAppearance({ ...preset });
    applyAppearanceVars(preset);
  }

  function updateField<K extends keyof StorefrontAppearance>(
    key: K,
    val: StorefrontAppearance[K]
  ) {
    const next = { ...appearance, [key]: val };
    setAppearance(next);
    applyAppearanceVars(next);
  }

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data?.url) {
      updateField("heroImage", data.url);
    }
  }

  async function publishToStorefront(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...settings,
          announcementText,
          appearance,
        }),
      });
      if (res.ok) {
        applyAppearanceVars(appearance);
        setSaved(true);
        setTimeout(() => setSaved(false), 3500);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title="Storefront UI, Seasons & Offers"
      subtitle="Change the entire website's colors, seasonal look (Avurudu, Christmas, Baby Shower, Flash Sale), Hero banner, and Offer strip in 1 click!"
    >
      {/* 1-Click Seasonal Theme Presets */}
      <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
              <Sparkles size={18} /> 1-Click Seasonal Website Themes
            </h2>
            <p className="text-xs text-cocoa/70">
              Tap any season or special event — colors, hero banner, and offer strip switch automatically!
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full bg-blush-soft px-4 py-2 text-xs font-bold text-brand hover:bg-blush"
          >
            Open Live Website <ExternalLink size={13} />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {(Object.values(SEASONAL_THEME_PRESETS) as StorefrontAppearance[]).map((preset) => {
            const active = appearance.seasonId === preset.seasonId;
            return (
              <button
                key={preset.seasonId}
                type="button"
                onClick={() => applySeasonPreset(preset.seasonId)}
                className={`flex flex-col items-start rounded-2xl border-2 p-3.5 text-left transition-all ${
                  active
                    ? "border-brand bg-blush-soft/55 shadow-soft"
                    : "border-blush/60 bg-cream hover:border-brand/40"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-5 w-5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: preset.brandHex }}
                  />
                  <span
                    className="h-5 w-5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: preset.blushHex }}
                  />
                  <span
                    className="h-5 w-5 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: preset.sageHex }}
                  />
                </div>
                <p className="mt-2.5 text-xs font-bold text-cocoa">{preset.seasonLabel}</p>
                <span className="mt-1 text-[10px] font-semibold text-brand">
                  {active ? "Selected ✓" : "Tap to preview"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <form onSubmit={publishToStorefront} className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 text-xs lg:col-span-7">
          {/* Seasonal Falling Animation Picker (Snow, Avurudu, Petals, Confetti) */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-3">
            <div>
              <h3 className="font-heading text-2xl font-bold text-brand">
                Seasonal Falling Animations (Snow, Flowers, Confetti)
              </h3>
              <p className="text-[11px] text-cocoa/70">
                Make snow fall across the site for Christmas, golden blossoms for Avurudu, or pastel petals for Baby Showers!
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SEASONAL_EFFECTS.map((ef) => {
                const active = (appearance.seasonalEffect || "stars") === ef.id;
                return (
                  <button
                    key={ef.id}
                    type="button"
                    onClick={() => updateField("seasonalEffect", ef.id)}
                    className={`rounded-2xl border-2 p-3 text-left transition-all ${
                      active
                        ? "border-brand bg-blush-soft/70 shadow-sm"
                        : "border-blush/60 bg-cream hover:border-brand/40"
                    }`}
                  >
                    <span className="text-lg">{ef.emoji}</span>
                    <p className="mt-1 text-xs font-bold text-brand">{ef.label}</p>
                    <p className="mt-0.5 text-[10px] leading-snug text-cocoa/70">{ef.desc}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Custom Colors */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-4">
            <h3 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
              <Palette size={18} /> Website Colors
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Main Brand Color", key: "brandHex" as const },
                { label: "Soft Accent / Blush", key: "blushHex" as const },
                { label: "Light Tint / Cards", key: "blushSoftHex" as const },
                { label: "Page Background", key: "creamHex" as const },
                { label: "Badge / Sage Accent", key: "sageHex" as const },
                { label: "Offer Strip Color", key: "offerBgHex" as const },
              ].map((c) => (
                <div key={c.key}>
                  <label className="block font-bold text-cocoa">{c.label}</label>
                  <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-blush bg-cream px-2.5 py-1.5">
                    <input
                      type="color"
                      value={appearance[c.key]}
                      onChange={(e) => updateField(c.key, e.target.value)}
                      className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent"
                    />
                    <span className="font-mono text-[11px] font-semibold uppercase">
                      {appearance[c.key]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hero Banner Editor */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-4">
            <h3 className="font-heading text-2xl font-bold text-brand">
              Home Page Top Banner (Hero)
            </h3>

            <div>
              <label className="block font-bold text-cocoa">Top Announcement Strip Text</label>
              <input
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
              />
            </div>

            <div>
              <label className="block font-bold text-cocoa">Small Badge Above Title</label>
              <input
                value={appearance.heroBadge}
                onChange={(e) => updateField("heroBadge", e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
              />
            </div>

            <div>
              <label className="block font-bold text-cocoa">Main Big Headline</label>
              <input
                value={appearance.heroHeadline}
                onChange={(e) => updateField("heroHeadline", e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-brand"
              />
            </div>

            <div>
              <label className="block font-bold text-cocoa">Short Welcome Message</label>
              <textarea
                rows={2}
                value={appearance.heroSubtext}
                onChange={(e) => updateField("heroSubtext", e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block font-bold text-cocoa">Main Button Text</label>
                <input
                  value={appearance.heroCtaText}
                  onChange={(e) => updateField("heroCtaText", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">Hero Baby Photo</label>
                <select
                  value={HERO_IMAGES.some((h) => h.url === appearance.heroImage) ? appearance.heroImage : ""}
                  onChange={(e) => {
                    if (e.target.value) updateField("heroImage", e.target.value);
                  }}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 font-semibold outline-none"
                >
                  <option value="">Custom Uploaded Photo</option>
                  {HERO_IMAGES.map((h) => (
                    <option key={h.url} value={h.url}>
                      {h.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand/45 bg-blush-soft/35 px-4 py-2.5 font-bold text-brand hover:bg-blush-soft/65">
              <Upload size={14} /> <Camera size={14} /> Upload Custom Seasonal Hero Photo
              <input type="file" accept="image/*" onChange={handleHeroUpload} className="hidden" />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blush bg-cream px-4 py-3 font-bold text-cocoa">
              <span>Show Playful Floating Pastel Bubbles (Fun for Kids!)</span>
              <input
                type="checkbox"
                checked={appearance.enablePlayfulBubbles}
                onChange={(e) => updateField("enablePlayfulBubbles", e.target.checked)}
                className="h-4 w-4 accent-brand"
              />
            </label>
          </section>

          {/* Special Seasonal Offer Banner */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
                <Megaphone size={18} /> Special Offer / Festival Banner
              </h3>
              <label className="inline-flex cursor-pointer items-center gap-2 font-bold text-brand">
                <span>{appearance.showOfferBanner ? "Visible ON" : "Hidden OFF"}</span>
                <input
                  type="checkbox"
                  checked={appearance.showOfferBanner}
                  onChange={(e) => updateField("showOfferBanner", e.target.checked)}
                  className="h-4 w-4 accent-brand"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block font-bold text-cocoa">Offer Tag (Small Pill)</label>
                <input
                  value={appearance.offerTag}
                  onChange={(e) => updateField("offerTag", e.target.value)}
                  placeholder="e.g. AVURUDU OFFER"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">Promo Code to Display</label>
                <input
                  value={appearance.offerCode}
                  onChange={(e) => updateField("offerCode", e.target.value.toUpperCase())}
                  placeholder="e.g. EVLIA10"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 font-bold uppercase outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-cocoa">Offer Main Heading</label>
              <input
                value={appearance.offerTitle}
                onChange={(e) => updateField("offerTitle", e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 font-semibold outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block font-bold text-cocoa">Offer Details</label>
                <input
                  value={appearance.offerSubtitle}
                  onChange={(e) => updateField("offerSubtitle", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">End Date / Note</label>
                <input
                  value={appearance.offerEndNote}
                  onChange={(e) => updateField("offerEndNote", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right: Sticky Live Storefront Mini Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-3xl border border-blush bg-white p-5 shadow-soft">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-brand">
                <Eye size={14} /> Live Storefront Preview
              </p>

              {/* Simulated browser frame */}
              <div
                className="overflow-hidden rounded-2xl border border-blush/70 shadow-sm"
                style={{ backgroundColor: appearance.creamHex }}
              >
                {/* Mini Announcement */}
                <div
                  className="flex items-center justify-between px-3 py-1.5 text-[9px] font-bold text-white"
                  style={{ backgroundColor: appearance.brandHex }}
                >
                  <span className="truncate">{announcementText || "EVLIA Sri Lanka · Islandwide Delivery"}</span>
                  <span className="ml-2 shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[8px]">
                    Effect: {SEASONAL_EFFECTS.find((e) => e.id === appearance.seasonalEffect)?.emoji || "✨"}{" "}
                    {appearance.seasonalEffect || "stars"}
                  </span>
                </div>

                {/* Mini Hero */}
                <div
                  className="grid grid-cols-12 items-center gap-3 p-4"
                  style={{
                    background: `linear-gradient(180deg, ${appearance.blushSoftHex} 0%, ${appearance.creamHex} 100%)`,
                  }}
                >
                  <div className="col-span-7">
                    <span className="inline-block rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-bold" style={{ color: appearance.brandHex }}>
                      {appearance.heroBadge}
                    </span>
                    <p
                      className="mt-1.5 font-heading text-lg font-bold leading-tight"
                      style={{ color: appearance.brandHex }}
                    >
                      {appearance.heroHeadline}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[9px] text-cocoa/75">
                      {appearance.heroSubtext}
                    </p>
                    <span
                      className="mt-2 inline-block rounded-full px-3 py-1 text-[9px] font-bold text-white"
                      style={{ backgroundColor: appearance.brandHex }}
                    >
                      {appearance.heroCtaText}
                    </span>
                  </div>
                  <div className="col-span-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={appearance.heroImage}
                      alt="Hero preview"
                      className="aspect-[4/3] w-full rounded-xl border-2 border-white object-cover shadow-sm"
                    />
                  </div>
                </div>

                {/* Mini Seasonal Offer Strip */}
                {appearance.showOfferBanner && (
                  <div className="p-3">
                    <div
                      className="rounded-xl p-3 text-center"
                      style={{ backgroundColor: appearance.offerBgHex }}
                    >
                      <span
                        className="rounded-full px-2 py-0.5 text-[8px] font-bold text-white"
                        style={{ backgroundColor: appearance.brandHex }}
                      >
                        {appearance.offerTag}
                      </span>
                      <p
                        className="mt-1 font-heading text-sm font-bold"
                        style={{ color: appearance.brandHex }}
                      >
                        {appearance.offerTitle}
                      </p>
                      <p className="text-[9px] text-cocoa/80">{appearance.offerSubtitle}</p>
                      {appearance.offerCode && (
                        <span className="mt-1 inline-block rounded bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-cocoa">
                          Code: {appearance.offerCode}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={saving}
                className="btn-primary mt-5 w-full gap-2 py-3.5 text-sm"
              >
                <Save size={16} />
                {saving ? "Publishing to Website..." : "Save & Publish UI to Website"}
              </button>

              {saved && (
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-bold text-sage-dark">
                  <CheckCircle2 size={15} /> Website UI &amp; Season Theme updated live!
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
    </AdminShell>
  );
}
