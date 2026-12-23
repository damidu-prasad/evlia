"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X, Sparkles } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { AGE_STAGES, formatLkr } from "@/lib/site";
import type { AgeStageKey, GenderType, Product, StoreCategory } from "@/types";

interface Props {
  initialProducts: Product[];
  categories?: StoreCategory[];
  defaultCategory?: string;
  defaultAge?: string;
  title?: string;
  subtitle?: string;
}

const COLOR_SWATCHES = [
  { name: "Warm Terracotta", hex: "#9E3520" },
  { name: "Peach Blush", hex: "#F8C8B4" },
  { name: "Soft Sage", hex: "#A8BFA8" },
  { name: "Warm Ivory", hex: "#F5ECE0" },
  { name: "Oatmeal Sand", hex: "#E6D7C3" },
];

export function ShopCatalogClient({
  initialProducts,
  categories = [],
  defaultCategory = "all",
  defaultAge = "all",
  title = "EVLIA Organic Collection",
  subtitle = "Breathable, 100% baby-safe garments photographed on real babies across every age stage.",
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory.toLowerCase());
  const [selectedAge, setSelectedAge] = useState<string>(defaultAge.toUpperCase() === "ALL" ? "all" : defaultAge.toUpperCase());
  const [selectedGender, setSelectedGender] = useState<"all" | GenderType>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc" | "popular">("newest");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory !== "all") {
      list = list.filter(
        (p) =>
          p.categorySlug.toLowerCase() === selectedCategory ||
          p.category.toLowerCase() === selectedCategory
      );
    }
    if (selectedAge !== "all") {
      list = list.filter((p) =>
        p.variants.some((v) => v.ageStage === (selectedAge as AgeStageKey))
      );
    }
    if (selectedGender !== "all") {
      list = list.filter((p) => p.gender === selectedGender || p.gender === "Unisex");
    }
    if (selectedColor !== "all") {
      list = list.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase().includes(selectedColor.toLowerCase().split(" ")[1] || selectedColor.toLowerCase()))
      );
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (inStockOnly) {
      list = list.filter((p) => p.variants.some((v) => v.stock > 0));
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "popular") list.sort((a, b) => b.reviewCount - a.reviewCount);
    else list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));

    return list;
  }, [
    initialProducts,
    selectedCategory,
    selectedAge,
    selectedGender,
    selectedColor,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  function resetFilters() {
    setSelectedCategory(defaultCategory.toLowerCase());
    setSelectedAge("all");
    setSelectedGender("all");
    setSelectedColor("all");
    setMaxPrice(15000);
    setInStockOnly(false);
  }

  const FilterBody = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand">Category</h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${
              selectedCategory === "all"
                ? "bg-brand text-white"
                : "border border-blush bg-cream text-cocoa hover:bg-blush-soft"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setSelectedCategory(c.slug)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                selectedCategory === c.slug
                  ? "bg-brand text-white"
                  : "border border-blush bg-cream text-cocoa hover:bg-blush-soft"
              }`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Age Stage */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand">Age / Size</h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedAge("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${
              selectedAge === "all"
                ? "bg-brand text-white"
                : "border border-blush bg-cream text-cocoa hover:bg-blush-soft"
            }`}
          >
            All Ages
          </button>
          {AGE_STAGES.map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={() => setSelectedAge(a.key)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                selectedAge === a.key
                  ? "bg-brand text-white"
                  : "border border-blush bg-cream text-cocoa hover:bg-blush-soft"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand">Gender</h3>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {(["all", "Boy", "Girl", "Unisex"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setSelectedGender(g)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium capitalize ${
                selectedGender === g
                  ? "border-brand bg-blush-soft font-semibold text-brand"
                  : "border-blush/70 bg-white text-cocoa"
              }`}
            >
              {g === "all" ? "All" : g}
            </button>
          ))}
        </div>
      </div>

      {/* Natural Color Swatches */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-brand">Natural Shades</h3>
        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedColor("all")}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
              selectedColor === "all" ? "border-brand text-brand font-bold" : "border-blush text-cocoa/70"
            }`}
          >
            Any
          </button>
          {COLOR_SWATCHES.map((c) => (
            <button
              key={c.name}
              type="button"
              title={c.name}
              onClick={() => setSelectedColor(selectedColor === c.name ? "all" : c.name)}
              className={`h-7 w-7 rounded-full border-2 transition-transform ${
                selectedColor === c.name
                  ? "scale-110 border-brand ring-2 ring-blush"
                  : "border-cocoa/20"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Max Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs">
          <h3 className="font-bold uppercase tracking-wider text-brand">Max Price</h3>
          <span className="font-semibold text-cocoa">{formatLkr(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={2500}
          max={15000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-2 w-full accent-brand"
        />
      </div>

      {/* In-Stock Only */}
      <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blush/70 bg-cream px-3.5 py-2.5 text-xs font-semibold text-cocoa">
        <span>In-Stock Only</span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="h-4 w-4 accent-brand"
        />
      </label>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full rounded-full border border-blush py-2 text-xs font-semibold text-brand hover:bg-blush-soft"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Header Banner */}
      <div className="rounded-3xl border border-blush/70 bg-gradient-to-r from-blush-soft/75 via-cream to-white p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
          EVLIA Boutique Catalog
        </p>
        <div className="mt-1 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-heading text-3xl font-bold text-brand sm:text-4xl">{title}</h1>
            <p className="mt-1.5 max-w-2xl text-xs text-cocoa/75 sm:text-sm">{subtitle}</p>
          </div>
          <Link href="/ai-studio" className="btn-secondary gap-1.5 text-xs shrink-0">
            <Sparkles size={14} />
            Not sure on size? Try AI Advisor
          </Link>
        </div>
      </div>

      {/* Mobile filter & sort bar */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-brand shadow-sm lg:hidden"
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
          <p className="text-xs text-cocoa/70">
            Showing <strong className="text-cocoa">{filtered.length}</strong> outfits
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          aria-label="Sort products"
          className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-cocoa outline-none focus:border-brand"
        >
          <option value="newest">Sort: Newest</option>
          <option value="popular">Sort: Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Main layout */}
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-3xl border border-blush/60 bg-white p-5 shadow-sm">
            {FilterBody}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-blush bg-white p-12 text-center">
              <p className="font-heading text-2xl font-bold text-brand">
                No matching outfits in this filter
              </p>
              <p className="mt-2 text-xs text-cocoa/70">
                Try clearing filters, or request a bespoke size / color from our Colombo studio.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button type="button" onClick={resetFilters} className="btn-secondary text-xs">
                  Clear Filters
                </button>
                <Link href="/request" className="btn-primary text-xs">
                  Request Custom Item
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Up Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-cocoa/45 backdrop-blur-sm lg:hidden">
          <div className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-blush/50 pb-3">
              <h2 className="font-heading text-2xl font-bold text-brand">Filter Collection</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft text-brand"
              >
                <X size={18} />
              </button>
            </div>
            {FilterBody}
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="btn-primary mt-6 w-full text-xs"
            >
              Show {filtered.length} Outfits
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
