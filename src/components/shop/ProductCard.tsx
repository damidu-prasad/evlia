"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { formatLkr } from "@/lib/site";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const wishlist = useEvliaStore((s) => s.wishlist);
  const toggleWishlist = useEvliaStore((s) => s.toggleWishlist);
  const addToCart = useEvliaStore((s) => s.addToCart);

  const isWished = wishlist.includes(product.slug);
  const firstInStock = product.variants.find((v) => v.stock > 0) || product.variants[0];
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const secondaryImage = product.images[1] || product.images[0];
  const uniqueStages = Array.from(new Set(product.variants.map((v) => v.ageStage)));
  const ageRangeLabel =
    uniqueStages.length > 1
      ? `${uniqueStages[0]} – ${uniqueStages[uniqueStages.length - 1]}`
      : uniqueStages[0] || "All Ages";

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    if (!firstInStock || totalStock === 0) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      title: product.title,
      ageStage: firstInStock.ageStage,
      colorName: firstInStock.colorName,
      colorHex: firstInStock.colorHex,
      price: product.price,
      image: product.images[0],
    });
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-[1.75rem] border-2 border-white bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      {/* Clean Fast-Loading Real Baby Photo */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-blush-soft/30"
      >
        {product.images[0]?.startsWith("data:") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <Image
              src={product.images[0] || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg"}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-opacity duration-500 group-hover:opacity-0"
            />
            <Image
              src={secondaryImage || product.images[0] || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg"}
              alt={`${product.title} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </>
        )}

        {/* Single clean offer badge if on sale */}
        {product.compareAtPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
            Save {formatLkr(product.compareAtPrice - product.price)}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.slug);
          }}
          aria-label="Save to favorites"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-brand shadow-sm transition-transform hover:scale-110"
        >
          <Heart size={16} className={isWished ? "fill-rose-500 text-rose-500" : ""} />
        </button>
      </Link>

      {/* Simple, Crystal-Clear Info */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-[11px] font-medium text-cocoa/60">
          <span>Ages {ageRangeLabel}</span>
          <span className="inline-flex items-center gap-0.5 text-cocoa">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 font-heading text-lg font-bold leading-snug text-brand hover:underline"
        >
          {product.title}
        </Link>

        {/* Natural Color Dots */}
        <div className="mt-2 flex items-center gap-1.5">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="h-3.5 w-3.5 rounded-full border border-cocoa/20"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="ml-1 text-[11px] text-cocoa/60">
            {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}
          </span>
        </div>

        {/* Price + Clear Always-Visible Action */}
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-cocoa">{formatLkr(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-cocoa/45 line-through">
                {formatLkr(product.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="mt-2.5 flex gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="flex-1 rounded-full bg-blush-soft py-2 text-center text-xs font-bold text-brand transition-colors hover:bg-blush"
            >
              See Details
            </Link>
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={totalStock === 0}
              aria-label="Quick add to bag"
              title="Add to Bag"
              className="flex h-8 w-9 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark disabled:opacity-40"
            >
              <ShoppingBag size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
