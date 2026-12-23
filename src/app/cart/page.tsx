"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, Gift, Truck, Tag, ArrowRight, ShoppingBag } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { formatLkr, SITE } from "@/lib/site";

export default function CartPage() {
  const {
    cart,
    updateQty,
    removeFromCart,
    giftWrap,
    setGiftWrap,
    giftMessage,
    setGiftMessage,
    promoCode,
    promoDiscount,
    setPromo,
    clearPromo,
  } = useEvliaStore();

  const [codeInput, setCodeInput] = useState(promoCode);
  const [promoError, setPromoError] = useState("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const giftCost = giftWrap ? SITE.giftWrapFee : 0;
  const remaining = Math.max(0, SITE.freeShippingThreshold - subtotal);
  const total = Math.max(0, subtotal + giftCost - promoDiscount);

  async function applyPromo() {
    setPromoError("");
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "validate", code: codeInput, subtotal }),
    });
    const data = await res.json();
    if (!res.ok) setPromoError(data.error || "Invalid code");
    else setPromo(data.coupon.code, data.discount, data.coupon.description);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-heading text-4xl font-bold text-brand">Your Shopping Bag</h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-blush bg-white p-12 text-center shadow-sm">
          <ShoppingBag size={36} className="mx-auto text-brand/60" />
          <p className="mt-4 font-heading text-2xl font-bold text-brand">Your bag is currently empty</p>
          <p className="mt-1 text-xs text-cocoa/70">
            Explore soft organic cotton outfits or build a custom baby gift box.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/shop" className="btn-primary text-xs">Explore Shop</Link>
            <Link href="/ai-studio" className="btn-secondary text-xs">Open AI Studio</Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {/* Free delivery bar */}
            <div className="rounded-2xl border border-blush bg-blush-soft/50 p-4 text-xs">
              <div className="flex items-center gap-2 font-semibold text-cocoa">
                <Truck size={16} className="text-brand" />
                {remaining === 0 ? (
                  <span className="text-sage-dark">You unlocked FREE Islandwide Courier Delivery!</span>
                ) : (
                  <span>
                    Add <strong className="text-brand">{formatLkr(remaining)}</strong> more for FREE delivery across Sri Lanka.
                  </span>
                )}
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-brand transition-all"
                  style={{ width: `${Math.min(100, (subtotal / SITE.freeShippingThreshold) * 100)}%` }}
                />
              </div>
            </div>

            {cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 rounded-2xl border border-blush/60 bg-white p-4 shadow-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-28 w-24 rounded-xl object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-heading text-xl font-bold text-brand hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-cocoa/70">
                        SKU: {item.sku} · Age: <strong>{item.ageStage}</strong> · Shade: {item.colorName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="text-cocoa/45 hover:text-brand"
                      aria-label="Remove item"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-blush bg-cream">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        className="px-3 py-1.5 text-brand"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        className="px-3 py-1.5 text-brand"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="text-base font-bold text-brand">
                      {formatLkr(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-brand">Order Summary</h2>

              {/* Gift Wrap */}
              <div className="mt-4 rounded-2xl border border-blush/60 bg-cream p-3.5">
                <label className="flex cursor-pointer items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Gift size={15} className="text-brand" />
                    EVLIA Keepsake Gift Wrap (+{formatLkr(SITE.giftWrapFee)})
                  </span>
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="h-4 w-4 accent-brand"
                  />
                </label>
                {giftWrap && (
                  <textarea
                    rows={2}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="Personal note for the handwritten gift card..."
                    className="mt-2.5 w-full rounded-xl border border-blush bg-white p-2.5 text-xs outline-none focus:border-brand"
                  />
                )}
              </div>

              {/* Promo Code */}
              <div className="mt-3 flex gap-2">
                <div className="flex flex-1 items-center gap-1.5 rounded-full border border-blush bg-cream px-3.5 py-2">
                  <Tag size={14} className="text-brand" />
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Code (e.g. EVLIA10)"
                    className="w-full bg-transparent text-xs outline-none uppercase placeholder:normal-case"
                  />
                </div>
                {promoCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearPromo();
                      setCodeInput("");
                    }}
                    className="rounded-full border border-brand px-4 text-xs font-semibold text-brand"
                  >
                    Clear
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-full bg-blush-soft px-4 text-xs font-bold text-brand hover:bg-blush"
                  >
                    Apply
                  </button>
                )}
              </div>
              {promoError && <p className="mt-1.5 text-xs text-red-600">{promoError}</p>}

              <div className="mt-5 space-y-2 border-t border-blush/60 pt-4 text-sm">
                <div className="flex justify-between text-cocoa/75">
                  <span>Subtotal</span>
                  <span>{formatLkr(subtotal)}</span>
                </div>
                {giftWrap && (
                  <div className="flex justify-between text-cocoa/75">
                    <span>Gift Wrap</span>
                    <span>{formatLkr(giftCost)}</span>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between font-medium text-sage-dark">
                    <span>Discount ({promoCode})</span>
                    <span>-{formatLkr(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-blush/50 pt-3 text-lg font-bold text-brand">
                  <span>Total</span>
                  <span>{formatLkr(total)}</span>
                </div>
                <p className="text-[11px] text-cocoa/60">
                  Shipping calculated by district at checkout (Free over Rs. 7,500)
                </p>
              </div>

              <Link href="/checkout" className="btn-primary mt-5 w-full gap-2 py-3.5">
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
