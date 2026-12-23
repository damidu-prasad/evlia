"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  MessageCircle,
  Heart,
  Sparkles,
  Box,
  CheckCircle2,
  AlertCircle,
  Star,
  Truck,
  ShieldCheck,
  Ruler,
  Droplets,
  Leaf,
} from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  AGE_STAGES,
  formatLkr,
  recommendAgeStageFromMeasurements,
  whatsappLink,
} from "@/lib/site";
import type { AgeStageKey, Product } from "@/types";

const Garment3DViewer = dynamic(
  () => import("./Garment3DViewer").then((m) => m.Garment3DViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[440px] items-center justify-center rounded-3xl border border-blush bg-cream text-xs text-brand">
        Loading 360° 3D View...
      </div>
    ),
  }
);

const FRIENDLY_AGE_NAMES: Record<AgeStageKey, string> = {
  "0-3M": "0 – 3 Months",
  "3-6M": "3 – 6 Months",
  "6-12M": "6 – 12 Months",
  "1-2Y": "1 – 2 Years",
  "2-3Y": "2 – 3 Years",
};

type ViewTab = "front" | "side" | "macro" | "3d";

export function ProductDetailClient({
  product,
  completeTheLook,
  allProducts,
  initial3D = false,
}: {
  product: Product;
  completeTheLook: Product[];
  allProducts: Product[];
  initial3D?: boolean;
}) {
  const { addToCart, toggleWishlist, wishlist, user, recordRecentlyViewed, recentlyViewed } =
    useEvliaStore();

  const availableStages = Array.from(new Set(product.variants.map((v) => v.ageStage)));
  const [selectedStage, setSelectedStage] = useState<AgeStageKey>(
    availableStages[0] || "6-12M"
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || { name: "Warm Terracotta", hex: "#9E3520" }
  );
  const [viewTab, setViewTab] = useState<ViewTab>(initial3D ? "3d" : "front");
  const [reviews, setReviews] = useState(product.reviews);
  const [reviewForm, setReviewForm] = useState({
    authorName: "",
    city: "Colombo",
    babyAge: selectedStage,
    rating: 5,
    comment: "",
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    recordRecentlyViewed(product.slug);
  }, [product.slug, recordRecentlyViewed]);

  const savedBaby = user?.babyProfiles?.[0];
  const babyRecommendation = savedBaby
    ? recommendAgeStageFromMeasurements(6, savedBaby.weightKg, savedBaby.heightCm)
    : null;

  const activeVariant =
    product.variants.find(
      (v) => v.ageStage === selectedStage && v.colorName === selectedColor.name
    ) || product.variants.find((v) => v.ageStage === selectedStage);

  const stock = activeVariant?.stock ?? 0;
  const isWished = wishlist.includes(product.slug);

  const stageMeta = AGE_STAGES.find((s) => s.key === selectedStage) || AGE_STAGES[2];
  const fitOnSet = product.fitOnGallery[selectedStage] || {
    front: product.images[0],
    side: product.images[1] || product.images[0],
    macro: product.images[2] || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg",
    poseNote: stageMeta.pose,
    approxHeightCm: stageMeta.approxHeightCm,
  };

  const activePhoto =
    viewTab === "front"
      ? fitOnSet.front
      : viewTab === "side"
      ? fitOnSet.side
      : fitOnSet.macro;

  function handleAddToBag() {
    if (stock <= 0) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      title: product.title,
      ageStage: selectedStage,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      price: product.price,
      image: product.images[0],
    });
  }

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewForm.comment.trim()) return;
    setSubmittingReview(true);
    try {
      const res = await fetch("/api/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          review: {
            authorName: reviewForm.authorName || user?.name || "Verified Parent",
            city: reviewForm.city,
            babyAge: reviewForm.babyAge,
            rating: reviewForm.rating,
            comment: reviewForm.comment,
          },
        }),
      });
      const data = await res.json();
      if (data.product?.reviews) {
        setReviews(data.product.reviews);
        setReviewForm({
          authorName: "",
          city: "Colombo",
          babyAge: selectedStage,
          rating: 5,
          comment: "",
        });
      }
    } finally {
      setSubmittingReview(false);
    }
  }

  const recentProducts = recentlyViewed
    .filter((s) => s !== product.slug)
    .map((s) => allProducts.find((p) => p.slug === s))
    .filter(Boolean) as Product[];

  const waOrderText = `Hi EVLIA! I'd like to order:\n• Outfit: ${product.title}\n• Baby Age: ${FRIENDLY_AGE_NAMES[selectedStage]}\n• Color: ${selectedColor.name}\n• Price: ${formatLkr(product.price)}\nPlease confirm delivery!`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      {/* Simple Back Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-cocoa/60">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span>/</span>
        <Link href={`/collections/${product.categorySlug}`} className="hover:text-brand">
          {product.category}
        </Link>
        <span>/</span>
        <span className="font-semibold text-brand">{product.title}</span>
      </nav>

      {/* Main Split: Clean Baby Photo (Left) + Simple 3-Step Buying Guide (Right) */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: Uncluttered Real Baby Photo + Simple 4-Button Switcher */}
        <div className="lg:col-span-6">
          {viewTab === "3d" ? (
            <Garment3DViewer
              colorHex={selectedColor.hex}
              ageStage={selectedStage}
              garmentStyle={product.garment3DStyle}
              title={product.title}
            />
          ) : (
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-blush-soft/30 shadow-soft">
              <div className="aspect-[3/4] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePhoto}
                  alt={`${product.title} — ${viewTab} photo`}
                  className="h-full w-full object-cover transition-all duration-300"
                />
              </div>
              <div className="flex items-center justify-between bg-white px-5 py-3 text-xs text-cocoa/75">
                <span>
                  Real Baby Photo · <strong className="text-brand">{FRIENDLY_AGE_NAMES[selectedStage]}</strong>
                </span>
                <span>Height {stageMeta.heightRange}</span>
              </div>
            </div>
          )}

          {/* Simple 4-button view switcher below photo */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {(
              [
                { id: "front", label: "Front Photo" },
                { id: "side", label: "Side Fit" },
                { id: "macro", label: "Fabric Zoom" },
                { id: "3d", label: "360° View" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setViewTab(btn.id)}
                className={`inline-flex items-center justify-center gap-1 rounded-2xl border py-2.5 text-xs font-bold transition-all ${
                  viewTab === btn.id
                    ? "border-brand bg-brand text-white shadow-sm"
                    : "border-blush bg-white text-cocoa hover:bg-blush-soft"
                }`}
              >
                {btn.id === "3d" && <Box size={13} />}
                <span>{btn.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: Super Simple 3-Step Buying Card */}
        <div className="lg:col-span-6">
          <div className="rounded-[2rem] border border-blush/70 bg-white p-6 shadow-sm sm:p-8">
            {/* Title + Rating */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="badge-trust">{product.category} · 100% Organic Cotton</span>
                <h1 className="mt-2 font-heading text-3xl font-bold leading-tight text-brand sm:text-4xl">
                  {product.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(product.slug)}
                aria-label="Save to wishlist"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blush bg-cream text-brand hover:bg-blush-soft"
              >
                <Heart size={19} className={isWished ? "fill-rose-500 text-rose-500" : ""} />
              </button>
            </div>

            <p className="mt-2 text-sm text-cocoa/80">{product.subtitle}</p>

            {/* Clear Price Box */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-blush/50 pb-4">
              <span className="text-3xl font-bold text-brand">{formatLkr(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-base text-cocoa/45 line-through">
                  {formatLkr(product.compareAtPrice)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-cocoa">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({reviews.length} reviews)
              </span>
              <p className="w-full text-xs text-cocoa/70">
                Or pay easily in <strong>3 installments of {formatLkr(Math.ceil(product.price / 3))}</strong> with Koko / Mintpay, or Cash on Delivery.
              </p>
            </div>

            {/* Saved Baby Profile Auto-Match */}
            {savedBaby && babyRecommendation && (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-sage/20 px-4 py-3 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-cocoa">
                  <Sparkles size={14} className="text-sage-dark" />
                  Best size for <strong>{savedBaby.name}</strong>:{" "}
                  <strong className="text-brand">
                    {FRIENDLY_AGE_NAMES[babyRecommendation.recommended]}
                  </strong>
                </span>
                {availableStages.includes(babyRecommendation.recommended) && (
                  <button
                    type="button"
                    onClick={() => setSelectedStage(babyRecommendation.recommended)}
                    className="rounded-full bg-brand px-3 py-1 text-[11px] font-bold text-white"
                  >
                    Use This Size
                  </button>
                )}
              </div>
            )}

            {/* STEP 1: Pick Color */}
            <div className="mt-5">
              <p className="text-xs font-bold text-cocoa">
                Step 1 · Pick a Color: <span className="text-brand">{selectedColor.name}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colors.map((c) => {
                  const active = c.name === selectedColor.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "border-brand bg-blush-soft/70 text-brand"
                          : "border-blush/60 bg-cream text-cocoa hover:border-brand/40"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-cocoa/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Pick Baby Age */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-cocoa">Step 2 · Pick Baby&apos;s Age</p>
                <Link
                  href="/ai-studio?tab=size-advisor"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
                >
                  <Ruler size={13} />
                  Unsure? Ask Size Helper
                </Link>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {AGE_STAGES.map((st) => {
                  const variant =
                    product.variants.find(
                      (v) => v.ageStage === st.key && v.colorName === selectedColor.name
                    ) || product.variants.find((v) => v.ageStage === st.key);
                  const stStock = variant?.stock ?? 0;
                  const active = selectedStage === st.key;

                  return (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => setSelectedStage(st.key)}
                      className={`rounded-2xl border-2 px-3 py-2.5 text-left transition-all ${
                        active
                          ? "border-brand bg-brand text-white shadow-sm"
                          : stStock > 0
                          ? "border-blush/70 bg-cream text-cocoa hover:border-brand"
                          : "border-blush/40 bg-cream/50 text-cocoa/45"
                      }`}
                    >
                      <span className="block text-xs font-bold">{FRIENDLY_AGE_NAMES[st.key]}</span>
                      <span
                        className={`block text-[10px] ${
                          active ? "text-blush" : stStock > 0 ? "text-sage-dark" : "text-cocoa/45"
                        }`}
                      >
                        {stStock > 0 ? "Available" : "Sold Out"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Simple Availability Line */}
              <div className="mt-3 text-xs font-semibold">
                {stock > 2 ? (
                  <span className="inline-flex items-center gap-1.5 text-sage-dark">
                    <CheckCircle2 size={15} /> Ready to ship today ({stock} in stock)
                  </span>
                ) : stock > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-brand">
                    <AlertCircle size={15} /> Hurry — only {stock} left in {FRIENDLY_AGE_NAMES[selectedStage]}!
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-red-700">
                    <AlertCircle size={15} /> Currently sold out in {FRIENDLY_AGE_NAMES[selectedStage]} — tap below to request it!
                  </span>
                )}
              </div>
            </div>

            {/* STEP 3: Order Now Buttons */}
            <div className="mt-6 space-y-2.5">
              <p className="text-xs font-bold text-cocoa">Step 3 · Place Your Order</p>
              {stock > 0 ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleAddToBag}
                    className="btn-primary w-full gap-2 py-3.5 text-sm"
                  >
                    <ShoppingBag size={17} />
                    Add to Bag
                  </button>
                  <a
                    href={whatsappLink(waOrderText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle size={17} />
                    Order on WhatsApp
                  </a>
                </div>
              ) : (
                <Link
                  href={`/request?sku=${encodeURIComponent(product.sku)}&item=${encodeURIComponent(product.title)}&size=${encodeURIComponent(selectedStage)}&color=${encodeURIComponent(selectedColor.name)}`}
                  className="btn-primary w-full py-3.5 text-sm"
                >
                  Request This Size ({FRIENDLY_AGE_NAMES[selectedStage]})
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Simple Visual "All About This Outfit" 4-Card Grid (easy to read at a glance!) */}
      <section className="mt-10">
        <div className="rounded-[2rem] border border-blush/70 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-3xl font-bold text-brand">About This Outfit</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-cocoa/85">
            {product.description}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-cream p-4">
              <Leaf size={20} className="text-sage-dark" />
              <h3 className="mt-2 font-heading text-xl font-bold text-brand">Soft Fabric</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa/80">{product.fabric}</p>
            </div>
            <div className="rounded-2xl bg-cream p-4">
              <ShieldCheck size={20} className="text-brand" />
              <h3 className="mt-2 font-heading text-xl font-bold text-brand">Baby-Skin Safe</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa/80">{product.skinSafety}</p>
            </div>
            <div className="rounded-2xl bg-cream p-4">
              <Droplets size={20} className="text-sky-600" />
              <h3 className="mt-2 font-heading text-xl font-bold text-brand">Easy Washing</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa/80">
                {product.careInstructions[0]}
              </p>
            </div>
            <div className="rounded-2xl bg-cream p-4">
              <Truck size={20} className="text-brand" />
              <h3 className="mt-2 font-heading text-xl font-bold text-brand">Fast Delivery</h3>
              <p className="mt-1 text-xs leading-relaxed text-cocoa/80">
                1–3 days islandwide (Free over Rs. 7,500) + 7-day easy size exchange.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Reviews */}
      <section className="mt-10 rounded-[2rem] border border-blush/70 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-bold text-brand">
              What Other Parents Say ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-3 text-xs text-cocoa/70">
                Be the first parent to leave a review for this outfit!
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-blush/50 bg-cream p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-cocoa">{r.authorName}</p>
                        <p className="text-[11px] text-cocoa/60">
                          {r.city} · Bought {r.babyAge}
                        </p>
                      </div>
                      <div className="flex gap-0.5 text-amber-400">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} size={13} className="fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-cocoa/85">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmitReview} className="rounded-2xl bg-blush-soft/45 p-5 lg:col-span-5">
            <h3 className="font-heading text-2xl font-bold text-brand">Write a Review</h3>
            <div className="mt-3 space-y-3 text-xs">
              <div>
                <label className="font-bold text-cocoa">Your Name</label>
                <input
                  required
                  value={reviewForm.authorName}
                  onChange={(e) => setReviewForm({ ...reviewForm, authorName: e.target.value })}
                  placeholder="e.g., Kasuni P."
                  className="mt-1 w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-cocoa">City</label>
                  <input
                    value={reviewForm.city}
                    onChange={(e) => setReviewForm({ ...reviewForm, city: e.target.value })}
                    placeholder="Colombo"
                    className="mt-1 w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="font-bold text-cocoa">Rating</label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-blush bg-white px-3 py-2.5 outline-none focus:border-brand"
                  >
                    <option value={5}>★★★★★ Love it!</option>
                    <option value={4}>★★★★ Very nice</option>
                    <option value={3}>★★★ Good</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-bold text-cocoa">Your Review</label>
                <textarea
                  required
                  rows={3}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="How soft is the fabric and how did it fit your baby?"
                  className="mt-1 w-full rounded-xl border border-blush bg-white px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <button type="submit" disabled={submittingReview} className="btn-primary w-full py-2.5 text-xs">
                {submittingReview ? "Posting..." : "Post Review"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Matching Outfits */}
      {completeTheLook.length > 0 && (
        <section className="mt-12">
          <h2 className="font-heading text-3xl font-bold text-brand">Goes Great With</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {completeTheLook.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="font-heading text-3xl font-bold text-brand">Recently Viewed</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {recentProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
