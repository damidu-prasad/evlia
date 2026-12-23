"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, AlertTriangle } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { Product } from "@/types";

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [lowOnly, setLowOnly] = useState(false);

  async function load() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function adjustStock(productId: string, variantId: string, stockDelta: number) {
    const res = await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, variantId, stockDelta }),
    });
    const data = await res.json();
    if (data.product) {
      setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
    }
  }

  const rows = products.flatMap((p) =>
    p.variants.map((v) => ({
      productId: p.id,
      productTitle: p.title,
      sku: p.sku,
      image: p.images[0],
      variant: v,
    }))
  );

  const visible = lowOnly ? rows.filter((r) => r.variant.stock <= 2) : rows;

  return (
    <AdminShell
      title="Inventory & Low-Stock Alerts"
      subtitle="One-tap mobile stock adjustments synced live across Website Checkout and WhatsApp Orders."
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLowOnly(false)}
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              !lowOnly ? "bg-brand text-white" : "border border-blush bg-white text-cocoa"
            }`}
          >
            All Variants ({rows.length})
          </button>
          <button
            type="button"
            onClick={() => setLowOnly(true)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
              lowOnly ? "bg-brand text-white" : "border border-blush bg-white text-brand"
            }`}
          >
            <AlertTriangle size={13} />
            Low Stock ≤ 2 ({rows.filter((r) => r.variant.stock <= 2).length})
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {visible.map(({ productId, productTitle, sku, image, variant }) => (
          <div
            key={variant.id}
            className={`flex items-center justify-between gap-3 rounded-2xl border bg-white p-4 shadow-sm ${
              variant.stock === 0
                ? "border-red-300 bg-red-50/40"
                : variant.stock <= 2
                ? "border-brand/40 bg-blush-soft/30"
                : "border-blush/60"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={productTitle} className="h-14 w-12 rounded-xl object-cover shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-cocoa">{productTitle}</p>
                <p className="text-xs text-cocoa/65">
                  {sku} · <strong className="text-brand">{variant.ageStage}</strong> · {variant.colorName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => adjustStock(productId, variant.id, -1)}
                aria-label="Decrease stock"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-blush bg-cream text-brand hover:bg-blush-soft"
              >
                <Minus size={15} />
              </button>
              <span
                className={`w-8 text-center text-base font-bold ${
                  variant.stock <= 2 ? "text-red-700" : "text-cocoa"
                }`}
              >
                {variant.stock}
              </span>
              <button
                type="button"
                onClick={() => adjustStock(productId, variant.id, 1)}
                aria-label="Increase stock"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
