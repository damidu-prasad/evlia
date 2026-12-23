"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { formatLkr } from "@/lib/site";
import type { Product } from "@/types";

export function SmartSearchOverlay() {
  const searchOpen = useEvliaStore((s) => s.searchOpen);
  const closeSearch = useEvliaStore((s) => s.closeSearch);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    setLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/products?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then((d) => setProducts(d.products || []))
        .catch(() => {})
        .finally(() => setLoading(false));
    }, 150);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-cocoa/45 px-4 pt-16 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-blush bg-cream shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-blush/60 bg-white px-5 py-4">
          <Search size={20} className="text-brand" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rompers, frocks, swaddles, gift boxes, SKU..."
            className="w-full bg-transparent text-sm text-cocoa outline-none placeholder:text-cocoa/45"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full px-2 py-1 text-xs text-cocoa/60 hover:bg-blush-soft"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-blush-soft text-brand hover:bg-blush"
          >
            <X size={16} />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-blush/40 px-5 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cocoa/55">
            Popular:
          </span>
          {["Romper", "Frock", "Swaddle", "Gift Box", "0-3M", "Organic"].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-brand shadow-sm transition-colors hover:bg-blush-soft"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Live results */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {loading ? (
            <p className="py-8 text-center text-sm text-cocoa/60">Searching EVLIA catalog...</p>
          ) : products.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-cocoa">
                No exact match in our current catalog for &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-cocoa/65">
                Looking for a custom color, size, or bespoke outfit?
              </p>
              <Link
                href="/request"
                onClick={closeSearch}
                className="btn-primary mt-4 text-xs"
              >
                Request a Custom Item
              </Link>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {products.slice(0, 6).map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-3 rounded-2xl border border-blush/50 bg-white p-2.5 transition-all hover:border-brand/40 hover:shadow-soft"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="h-16 w-14 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-cocoa">{p.title}</p>
                    <p className="text-xs text-cocoa/60">{p.category} · {p.sku}</p>
                    <p className="mt-1 text-xs font-bold text-brand">{formatLkr(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-blush-soft/70 px-4 py-3 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-cocoa">
              <Sparkles size={14} className="text-brand" />
              Not sure which size fits your baby best?
            </span>
            <Link
              href="/ai-studio"
              onClick={closeSearch}
              className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              Try AI Size Advisor <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
