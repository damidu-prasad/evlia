"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Sparkles, Ruler, Gift, ShoppingBag, CheckCircle2, Heart } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { useEvliaStore } from "@/store/useEvliaStore";
import { AGE_STAGES, formatLkr } from "@/lib/site";
import type { AgeStageKey, GenderType, Product } from "@/types";

interface SizeAdviceResult {
  recommendedSize: AgeStageKey;
  wearDuration: string;
  fitConfidence: number;
  stylistNote: string;
  matchingProducts: Product[];
}

interface GiftBoxResult {
  curatedItems: {
    product: Product;
    selectedStage: AgeStageKey;
    selectedColor: string;
    selectedColorHex: string;
  }[];
  subtotal: number;
  bundleDiscount: number;
  finalTotal: number;
  giftCardNote: string;
  boxTheme: string;
}

function AIStudioInner() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "gift-box" ? "gift-box" : "size-advisor";
  const initialBudget = Number(searchParams.get("budget") || 8000);

  const [activeTab, setActiveTab] = useState<"size-advisor" | "gift-box">(initialTab);
  const { addToCart, setGiftWrap, setGiftMessage } = useEvliaStore();

  // Tab 1: AI Size Advisor state
  const [ageMonths, setAgeMonths] = useState(7);
  const [weightKg, setWeightKg] = useState(8.2);
  const [heightCm, setHeightCm] = useState(70);
  const [sizeGender, setSizeGender] = useState<GenderType>("Unisex");
  const [sizeResult, setSizeResult] = useState<SizeAdviceResult | null>(null);
  const [loadingSize, setLoadingSize] = useState(false);

  // Tab 2: AI Gift Box Builder state
  const [budget, setBudget] = useState(initialBudget);
  const [giftAge, setGiftAge] = useState<AgeStageKey>("0-3M");
  const [giftGender, setGiftGender] = useState<GenderType>("Unisex");
  const [occasion, setOccasion] = useState("Newborn");
  const [babyName, setBabyName] = useState("");
  const [giftResult, setGiftResult] = useState<GiftBoxResult | null>(null);
  const [loadingGift, setLoadingGift] = useState(false);
  const [cardDraft, setCardDraft] = useState("");

  async function runSizeAdvisor(e?: React.FormEvent) {
    e?.preventDefault();
    setLoadingSize(true);
    try {
      const res = await fetch("/api/ai/size-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ageMonths, weightKg, heightCm, gender: sizeGender }),
      });
      const data = await res.json();
      setSizeResult(data);
    } finally {
      setLoadingSize(false);
    }
  }

  async function runGiftBuilder(e?: React.FormEvent) {
    e?.preventDefault();
    setLoadingGift(true);
    try {
      const res = await fetch("/api/ai/gift-box", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget,
          ageStage: giftAge,
          gender: giftGender,
          occasion,
          babyName,
        }),
      });
      const data = await res.json();
      setGiftResult(data);
      setCardDraft(data.giftCardNote || "");
    } finally {
      setLoadingGift(false);
    }
  }

  useEffect(() => {
    runSizeAdvisor();
    runGiftBuilder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addCompleteGiftBox() {
    if (!giftResult) return;
    for (const entry of giftResult.curatedItems) {
      addToCart({
        productId: entry.product.id,
        slug: entry.product.slug,
        sku: entry.product.sku,
        title: entry.product.title,
        ageStage: entry.selectedStage,
        colorName: entry.selectedColor,
        colorHex: entry.selectedColorHex,
        price: entry.product.price,
        image: entry.product.images[0],
      });
    }
    setGiftWrap(true);
    setGiftMessage(cardDraft);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Studio Hero */}
      <div className="rounded-[2rem] border border-blush bg-gradient-to-br from-blush-soft/80 via-cream to-white p-6 text-center shadow-sm md:p-10">
        <span className="badge-trust">
          <Sparkles size={13} className="mr-1.5" />
          Powered by EVLIA Gemini AI
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-brand sm:text-5xl">
          EVLIA AI Baby Studio
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-xs text-cocoa/80 sm:text-sm">
          Find the exact organic outfit size with 3–4 months of tropical growth comfort, or curate a custom heirloom baby gift box tailored to your budget and occasion.
        </p>

        {/* Tab Switcher */}
        <div className="mt-6 inline-flex rounded-full border border-blush bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("size-advisor")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
              activeTab === "size-advisor"
                ? "bg-brand text-white shadow-soft"
                : "text-cocoa hover:text-brand"
            }`}
          >
            <Ruler size={15} />
            AI Size &amp; Growth Advisor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("gift-box")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
              activeTab === "gift-box"
                ? "bg-brand text-white shadow-soft"
                : "text-cocoa hover:text-brand"
            }`}
          >
            <Gift size={15} />
            AI Gift Box Builder
          </button>
        </div>
      </div>

      {/* TAB 1: AI Size & Growth Advisor */}
      {activeTab === "size-advisor" && (
        <div className="mt-8 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={runSizeAdvisor}
              className="space-y-4 rounded-3xl border border-blush/70 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="font-heading text-2xl font-bold text-brand">
                Enter Baby Measurements
              </h2>
              <p className="text-xs text-cocoa/70">
                Our growth predictor factors in Sri Lankan baby percentiles and ~3–4 months of comfortable breathing room.
              </p>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <label htmlFor="age-months">Baby Age</label>
                  <span className="text-brand">{ageMonths} months</span>
                </div>
                <input
                  id="age-months"
                  type="range"
                  min={0}
                  max={36}
                  value={ageMonths}
                  onChange={(e) => setAgeMonths(Number(e.target.value))}
                  className="mt-1.5 w-full accent-brand"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-cocoa">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    min={2.2}
                    max={18}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-semibold text-brand outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-cocoa">Height (cm)</label>
                  <input
                    type="number"
                    step="1"
                    min={46}
                    max={102}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-semibold text-brand outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-cocoa">Shopping For</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(["Unisex", "Girl", "Boy"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSizeGender(g)}
                      className={`rounded-xl border py-2 text-xs font-semibold ${
                        sizeGender === g
                          ? "border-brand bg-blush-soft text-brand"
                          : "border-blush bg-cream text-cocoa"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loadingSize} className="btn-primary w-full gap-2">
                <Sparkles size={15} />
                {loadingSize ? "Calculating Best Fit..." : "Predict Best EVLIA Size"}
              </button>
            </form>

            {/* Prediction Result */}
            <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm lg:col-span-7">
              {sizeResult ? (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="badge-trust">
                        <CheckCircle2 size={13} className="mr-1" />
                        {sizeResult.fitConfidence}% Fit Confidence
                      </span>
                      <span className="text-xs font-semibold text-cocoa/70">
                        Expected Wear: <strong className="text-brand">{sizeResult.wearDuration}</strong>
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-5 rounded-3xl bg-blush-soft/60 p-5">
                      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand text-white shadow-soft">
                        <span className="text-[10px] uppercase tracking-wider text-blush">Best Size</span>
                        <span className="font-heading text-2xl font-bold">
                          {sizeResult.recommendedSize}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-bold text-brand">
                          Recommended Stage: {sizeResult.recommendedSize}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-cocoa/85">
                          {sizeResult.stylistNote}
                        </p>
                      </div>
                    </div>

                    {/* Growth timeline visual */}
                    <div className="mt-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-cocoa/60">
                        EVLIA Age-Stage Fit Scale
                      </p>
                      <div className="mt-2 grid grid-cols-5 gap-1.5">
                        {AGE_STAGES.map((st) => (
                          <div
                            key={st.key}
                            className={`rounded-xl px-2 py-2 text-center text-[11px] ${
                              st.key === sizeResult.recommendedSize
                                ? "bg-brand font-bold text-white shadow-sm"
                                : "bg-cream text-cocoa/60"
                            }`}
                          >
                            {st.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-cocoa/65">
                    Below are <strong>{sizeResult.matchingProducts.length}</strong> in-stock EVLIA outfits currently ready in size{" "}
                    <strong className="text-brand">{sizeResult.recommendedSize}</strong>.
                  </p>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-cocoa/60">
                  Enter measurements to view your personalized fit recommendation.
                </div>
              )}
            </div>
          </div>

          {sizeResult && sizeResult.matchingProducts.length > 0 && (
            <div>
              <h3 className="font-heading text-3xl font-bold text-brand">
                In-Stock Outfits Ready in {sizeResult.recommendedSize}
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {sizeResult.matchingProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: AI Gift Box Builder */}
      {activeTab === "gift-box" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={runGiftBuilder}
            className="space-y-4 rounded-3xl border border-blush/70 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <h2 className="font-heading text-2xl font-bold text-brand">
              Design Your Custom Gift Box
            </h2>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <label>Gift Budget</label>
                <span className="text-brand font-bold">{formatLkr(budget)}</span>
              </div>
              <input
                type="range"
                min={3000}
                max={16000}
                step={500}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-1.5 w-full accent-brand"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[4500, 7500, 10000, 14000].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setBudget(v)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      budget === v ? "bg-brand text-white" : "bg-blush-soft text-brand"
                    }`}
                  >
                    {formatLkr(v)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-cocoa">Occasion</label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 text-xs font-semibold outline-none focus:border-brand"
                >
                  <option>Newborn</option>
                  <option>Baby Shower</option>
                  <option>1st Birthday</option>
                  <option>Avurudu / Festival</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-cocoa">Baby Age</label>
                <select
                  value={giftAge}
                  onChange={(e) => setGiftAge(e.target.value as AgeStageKey)}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 text-xs font-semibold outline-none focus:border-brand"
                >
                  {AGE_STAGES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label} ({s.note})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-cocoa">Baby Gender Theme</label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(["Unisex", "Girl", "Boy"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGiftGender(g)}
                    className={`rounded-xl border py-2 text-xs font-semibold ${
                      giftGender === g
                        ? "border-brand bg-blush-soft text-brand"
                        : "border-blush bg-cream text-cocoa"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-cocoa">
                Baby&apos;s Name (Optional for Card)
              </label>
              <input
                value={babyName}
                onChange={(e) => setBabyName(e.target.value)}
                placeholder="e.g., Aarya, Kavin, Zayd..."
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-xs outline-none focus:border-brand"
              />
            </div>

            <button type="submit" disabled={loadingGift} className="btn-primary w-full gap-2">
              <Sparkles size={15} />
              {loadingGift ? "Curating In-Stock Pieces..." : "Curate My EVLIA Gift Box"}
            </button>
          </form>

          {/* Curated Box Preview */}
          <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm lg:col-span-7">
            {giftResult ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blush/50 pb-4">
                  <div>
                    <span className="badge-trust">AI Curated Keepsake Box</span>
                    <h3 className="mt-1 font-heading text-2xl font-bold text-brand">
                      {giftResult.boxTheme}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cocoa/60">Curated Bundle Total</p>
                    <p className="text-2xl font-bold text-brand">
                      {formatLkr(giftResult.finalTotal)}
                    </p>
                    {giftResult.bundleDiscount > 0 && (
                      <p className="text-[11px] font-semibold text-sage-dark">
                        Includes 8% Bundle Savings (-{formatLkr(giftResult.bundleDiscount)})
                      </p>
                    )}
                  </div>
                </div>

                {/* Curated pieces */}
                <div className="space-y-3">
                  {giftResult.curatedItems.map((entry) => (
                    <div
                      key={entry.product.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-blush/60 bg-cream p-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={entry.product.images[0]}
                        alt={entry.product.title}
                        className="h-16 w-14 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-bold text-cocoa">
                          {entry.product.title}
                        </p>
                        <p className="text-xs text-cocoa/65">
                          Size: <strong>{entry.selectedStage}</strong> · Shade: {entry.selectedColor}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-brand">
                        {formatLkr(entry.product.price)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* AI Handwritten Gift Card Note */}
                <div className="rounded-2xl border border-blush bg-blush-soft/45 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
                    <Heart size={14} className="fill-brand" />
                    Handwritten Cotton Gift Card Message (Editable)
                  </div>
                  <textarea
                    rows={3}
                    value={cardDraft}
                    onChange={(e) => setCardDraft(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-blush bg-white p-3 text-xs italic leading-relaxed text-cocoa outline-none focus:border-brand"
                  />
                </div>

                <button
                  type="button"
                  onClick={addCompleteGiftBox}
                  className="btn-primary w-full gap-2 py-3.5"
                >
                  <ShoppingBag size={16} />
                  Add Complete Gift Box &amp; Card to Bag ({formatLkr(giftResult.finalTotal)})
                </button>
              </div>
            ) : (
              <p className="text-xs text-cocoa/60">Building your curated gift box...</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AIStudioPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-brand">Loading AI Studio...</div>}>
      <AIStudioInner />
    </Suspense>
  );
}
