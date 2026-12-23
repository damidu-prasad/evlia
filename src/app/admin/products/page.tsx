"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, ExternalLink, Camera, Upload, CheckCircle2, Eye } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AGE_STAGES, formatLkr } from "@/lib/site";
import type { AgeStageKey, Product, StoreCategory } from "@/types";

const STUDIO_PRESET_PHOTOS = [
  { label: "Terracotta Romper Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg" },
  { label: "Peach Blush Smocked Frock", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg" },
  { label: "Toddler Linen Two-Piece", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg" },
  { label: "Newborn Muslin Swaddle", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg" },
  { label: "Heirloom Gift Box", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg" },
  { label: "Accessories Trio", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-accessories.jpg" },
];

const COLOR_PRESETS = [
  { name: "Warm Terracotta", hex: "#9E3520" },
  { name: "Peach Blush", hex: "#F8C8B4" },
  { name: "Soft Sage", hex: "#A8BFA8" },
  { name: "Warm Ivory", hex: "#F5ECE0" },
  { name: "Oatmeal Sand", hex: "#E6D7C3" },
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [showAdd, setShowAdd] = useState(true);
  const [savedBanner, setSavedBanner] = useState("");
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    sku: "",
    category: "Rompers",
    gender: "Unisex",
    price: 3800,
    compareAtPrice: "",
    colorName: "Warm Terracotta",
    colorHex: "#9E3520",
    ageStages: ["0-3M", "3-6M", "6-12M"] as AgeStageKey[],
    initialStock: 6,
    imageUrl: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
    fabric: "100% Soft Organic Cotton Muslin",
    description: "",
  });

  async function load() {
    const [pRes, cRes] = await Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]);
    setProducts(pRes.products || []);
    setCategories(cRes.categories || []);
  }

  useEffect(() => {
    load();
  }, []);

  function toggleAgeStage(stage: AgeStageKey) {
    setForm((prev) => {
      const exists = prev.ageStages.includes(stage);
      const next = exists
        ? prev.ageStages.filter((s) => s !== stage)
        : [...prev.ageStages, stage];
      return { ...prev, ageStages: next.length > 0 ? next : [stage] };
    });
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data?.url) {
      setForm((prev) => ({ ...prev, imageUrl: data.url }));
    }
  }

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      }),
    });
    if (res.ok) {
      setSavedBanner(`"${form.title}" added to the EVLIA website!`);
      setTimeout(() => setSavedBanner(""), 4000);
      setForm({
        title: "",
        subtitle: "",
        sku: "",
        category: "Rompers",
        gender: "Unisex",
        price: 3800,
        compareAtPrice: "",
        colorName: "Warm Terracotta",
        colorHex: "#9E3520",
        ageStages: ["0-3M", "3-6M", "6-12M"],
        initialStock: 6,
        imageUrl: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
        fabric: "100% Soft Organic Cotton Muslin",
        description: "",
      });
      await load();
    }
  }

  return (
    <AdminShell
      title="Products Manager"
      subtitle="Add new baby clothes step-by-step — every box is clearly labeled with a live website preview."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {savedBanner ? (
          <div className="inline-flex items-center gap-2 rounded-full bg-sage/30 px-4 py-2 text-xs font-bold text-sage-dark">
            <CheckCircle2 size={15} /> {savedBanner}
          </div>
        ) : (
          <p className="text-xs text-cocoa/70">
            Total live outfits on store: <strong className="text-brand">{products.length}</strong>
          </p>
        )}

        <button
          type="button"
          onClick={() => setShowAdd((s) => !s)}
          className="btn-primary gap-1.5 text-xs"
        >
          <Plus size={15} /> {showAdd ? "Hide Add Product Form" : "Add New Baby Product"}
        </button>
      </div>

      {/* Super Clear Step-by-Step Add Product Form + Live Website Card Preview */}
      {showAdd && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddProduct}
            className="space-y-6 rounded-3xl border border-brand/35 bg-white p-6 shadow-soft text-xs lg:col-span-8"
          >
            <div className="border-b border-blush/60 pb-3">
              <h2 className="font-heading text-2xl font-bold text-brand">
                Add a New Baby Product
              </h2>
              <p className="text-[11px] text-cocoa/65">
                Fill in each labeled field below. You can see how it will appear to customers on the right!
              </p>
            </div>

            {/* Section 1: Basic Info */}
            <div className="space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                1. Basic Product Details
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="prod-name" className="block text-xs font-bold text-cocoa">
                    Product Name *
                  </label>
                  <p className="text-[11px] text-cocoa/60">
                    The main title customers see on the website (e.g. Soft Peach Organic Cotton Romper)
                  </p>
                  <input
                    id="prod-name"
                    required
                    placeholder="Type product name here..."
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm font-medium outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label htmlFor="prod-subtitle" className="block text-xs font-bold text-cocoa">
                    Short Tagline (Optional)
                  </label>
                  <p className="text-[11px] text-cocoa/60">
                    1 short line shown under the name (e.g. 100% Breathable Muslin)
                  </p>
                  <input
                    id="prod-subtitle"
                    placeholder="e.g. Soft double-gauze cotton with coconut buttons"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label htmlFor="prod-sku" className="block text-xs font-bold text-cocoa">
                    Product Code / SKU (Optional)
                  </label>
                  <p className="text-[11px] text-cocoa/60">
                    Your short reference code (auto-created if left blank)
                  </p>
                  <input
                    id="prod-sku"
                    placeholder="e.g. EVL-RMP-009"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="prod-category" className="block text-xs font-bold text-cocoa">
                    Category (Item Type) *
                  </label>
                  <select
                    id="prod-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 font-semibold outline-none focus:border-brand"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.emoji} {c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-gender" className="block text-xs font-bold text-cocoa">
                    For Boy / Girl / Unisex *
                  </label>
                  <select
                    id="prod-gender"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 font-semibold outline-none focus:border-brand"
                  >
                    <option value="Unisex">Unisex (Both Boy &amp; Girl)</option>
                    <option value="Girl">Baby Girl</option>
                    <option value="Boy">Baby Boy</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Price & Stock */}
            <div className="space-y-4 border-t border-blush/50 pt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                2. Price, Color &amp; Available Sizes
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="prod-price" className="block text-xs font-bold text-cocoa">
                    Selling Price (Rs.) *
                  </label>
                  <p className="text-[11px] text-cocoa/60">Final customer price in LKR</p>
                  <input
                    id="prod-price"
                    type="number"
                    required
                    min={100}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-bold text-brand outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label htmlFor="prod-compare" className="block text-xs font-bold text-cocoa">
                    Old Price (Optional Offer)
                  </label>
                  <p className="text-[11px] text-cocoa/60">Leave empty if not on sale</p>
                  <input
                    id="prod-compare"
                    type="number"
                    placeholder="e.g. 4200"
                    value={form.compareAtPrice}
                    onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label htmlFor="prod-stock" className="block text-xs font-bold text-cocoa">
                    Quantity in Stock (Per Size) *
                  </label>
                  <p className="text-[11px] text-cocoa/60">How many pieces ready to sell?</p>
                  <input
                    id="prod-stock"
                    type="number"
                    min={0}
                    required
                    value={form.initialStock}
                    onChange={(e) => setForm({ ...form, initialStock: Number(e.target.value) })}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-bold outline-none focus:border-brand"
                  />
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-xs font-bold text-cocoa">
                  Outfit Color Name &amp; Shade
                </label>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setForm({ ...form, colorName: c.name, colorHex: c.hex })}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        form.colorName === c.name
                          ? "border-brand bg-blush-soft text-brand"
                          : "border-blush bg-cream text-cocoa"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-cocoa/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                  <input
                    value={form.colorName}
                    onChange={(e) => setForm({ ...form, colorName: e.target.value })}
                    placeholder="Or type custom color name"
                    className="rounded-full border border-blush bg-cream px-3 py-1.5 text-xs outline-none focus:border-brand"
                  />
                </div>
              </div>

              {/* Age Sizes Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-cocoa">
                  Which Baby Age Sizes Are Available? (Tap to select)
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {AGE_STAGES.map((st) => {
                    const selected = form.ageStages.includes(st.key);
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => toggleAgeStage(st.key)}
                        className={`rounded-2xl border-2 px-3.5 py-2 text-xs font-bold transition-all ${
                          selected
                            ? "border-brand bg-brand text-white shadow-sm"
                            : "border-blush bg-cream text-cocoa/70"
                        }`}
                      >
                        {st.label} ({st.note})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 3: Photo & Description */}
            <div className="space-y-4 border-t border-blush/50 pt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                3. Product Photo &amp; Fabric Details
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1 text-xs font-bold text-cocoa">
                    <Upload size={13} className="text-brand" /> Upload Real Baby Photo (From Phone / PC)
                  </label>
                  <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand/45 bg-blush-soft/35 px-4 py-3 text-xs font-bold text-brand hover:bg-blush-soft/65">
                    <Camera size={15} />
                    Choose Photo from Device
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label htmlFor="prod-preset-img" className="block text-xs font-bold text-cocoa">
                    Or Pick a Ready Studio Photo
                  </label>
                  <select
                    id="prod-preset-img"
                    value={
                      STUDIO_PRESET_PHOTOS.some((p) => p.url === form.imageUrl)
                        ? form.imageUrl
                        : ""
                    }
                    onChange={(e) => {
                      if (e.target.value) setForm({ ...form, imageUrl: e.target.value });
                    }}
                    className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-3 font-semibold outline-none focus:border-brand"
                  >
                    <option value="">Custom Uploaded Photo</option>
                    {STUDIO_PRESET_PHOTOS.map((ph) => (
                      <option key={ph.url} value={ph.url}>
                        {ph.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="prod-fabric" className="block text-xs font-bold text-cocoa">
                  Fabric / Material
                </label>
                <input
                  id="prod-fabric"
                  value={form.fabric}
                  onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                  placeholder="e.g. 100% Organic Cotton Muslin"
                  className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="prod-desc" className="block text-xs font-bold text-cocoa">
                  Product Description (Why parents will love it)
                </label>
                <textarea
                  id="prod-desc"
                  rows={3}
                  placeholder="Explain how soft the fabric feels, easy snaps for diaper changes, cool for Sri Lanka weather..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-3.5 text-sm">
              Publish Product to EVLIA Website
            </button>
          </form>

          {/* LIVE WEBSITE PREVIEW CARD */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-blush bg-blush-soft/35 p-5">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-bold text-brand">
                <Eye size={15} />
                Live Preview (How Customers See It)
              </div>

              <div className="overflow-hidden rounded-[1.75rem] border-2 border-white bg-white shadow-soft">
                <div className="aspect-[3/4] overflow-hidden bg-blush-soft/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.imageUrl}
                    alt="Live product preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-medium text-cocoa/60">
                    {form.category} · Ages {form.ageStages.join(", ")}
                  </p>
                  <p className="mt-1 font-heading text-xl font-bold text-brand">
                    {form.title || "Your Product Name Here"}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-cocoa/70">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-cocoa/20"
                      style={{ backgroundColor: form.colorHex }}
                    />
                    <span>{form.colorName}</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-cocoa">
                      {formatLkr(form.price || 0)}
                    </span>
                    {form.compareAtPrice && Number(form.compareAtPrice) > form.price && (
                      <span className="text-xs text-cocoa/45 line-through">
                        {formatLkr(Number(form.compareAtPrice))}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 rounded-full bg-blush-soft py-2 text-center text-xs font-bold text-brand">
                    See Details ({form.initialStock} per size)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Products List */}
      <div className="mt-8 space-y-4">
        <h2 className="font-heading text-2xl font-bold text-brand">All Live Products</h2>
        {products.map((p) => (
          <div
            key={p.id}
            className="flex flex-col gap-4 rounded-3xl border border-blush/70 bg-white p-5 shadow-sm sm:flex-row"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.images[0]}
              alt={p.title}
              className="h-28 w-24 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-brand">{p.title}</h3>
                  <p className="text-xs text-cocoa/65">
                    Code: {p.sku} · {p.category} · {p.gender} · <strong>{formatLkr(p.price)}</strong>
                  </p>
                </div>
                <Link
                  href={`/product/${p.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-blush-soft px-3.5 py-1.5 text-xs font-bold text-brand"
                >
                  View on Site <ExternalLink size={12} />
                </Link>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {p.variants.map((v) => (
                  <span
                    key={v.id}
                    className={`rounded-xl border px-2.5 py-1 text-[11px] font-semibold ${
                      v.stock === 0
                        ? "border-red-200 bg-red-50 text-red-700"
                        : v.stock <= 2
                        ? "border-brand/40 bg-blush-soft text-brand"
                        : "border-blush/60 bg-cream text-cocoa"
                    }`}
                  >
                    Age {v.ageStage} ({v.colorName}): <strong>{v.stock} pcs</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
