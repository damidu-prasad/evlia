"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Minus, Plus, Trash2, Gift, Truck, Tag, ShoppingBag } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { formatLkr, SITE } from "@/lib/site";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    closeCart,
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
  const [checkingPromo, setCheckingPromo] = useState(false);

  if (!cartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const giftWrapCost = giftWrap ? SITE.giftWrapFee : 0;
  const remainingForFreeShip = Math.max(0, SITE.freeShippingThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / SITE.freeShippingThreshold) * 100));
  const total = Math.max(0, subtotal + giftWrapCost - promoDiscount);

  async function applyPromo() {
    if (!codeInput.trim()) return;
    setCheckingPromo(true);
    setPromoError("");
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "validate", code: codeInput, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPromoError(data.error || "Invalid code");
      } else {
        setPromo(data.coupon.code, data.discount, data.coupon.description);
      }
    } catch {
      setPromoError("Could not validate promo code.");
    } finally {
      setCheckingPromo(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-cocoa/45 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-blush/60 bg-white px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-brand" />
            <h2 className="font-heading text-2xl font-bold text-brand">Your EVLIA Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft text-brand hover:bg-blush"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free delivery progress bar */}
        <div className="border-b border-blush/50 bg-blush-soft/45 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-cocoa">
            <Truck size={15} className="text-brand" />
            {remainingForFreeShip === 0 ? (
              <span className="font-semibold text-sage-dark">
                You unlocked FREE Islandwide Delivery!
              </span>
            ) : (
              <span>
                Add <strong className="text-brand">{formatLkr(remainingForFreeShip)}</strong> more for{" "}
                <strong>FREE Islandwide Delivery</strong>
              </span>
            )}
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blush-soft text-brand">
                <ShoppingBag size={28} />
              </div>
              <p className="mt-4 font-heading text-2xl font-semibold text-brand">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-cocoa/70">
                Explore organic baby rompers, hand-smocked frocks, or let our AI Gift Box Stylist curate a bundle for you.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link href="/shop" onClick={closeCart} className="btn-primary text-xs">
                  Explore Collection
                </Link>
                <Link href="/ai-studio" onClick={closeCart} className="btn-secondary text-xs">
                  AI Gift Box Builder
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-blush/60 bg-white p-3 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-20 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="line-clamp-1 text-sm font-semibold text-cocoa hover:text-brand"
                      >
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label="Remove item"
                        className="text-cocoa/40 hover:text-brand"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-cocoa/70">
                      <span className="rounded-full bg-blush-soft px-2 py-0.5 font-medium text-brand">
                        {item.ageStage}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-cocoa/20"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        {item.colorName}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-blush bg-cream">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="px-2.5 py-1 text-brand hover:bg-blush-soft rounded-l-full"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="px-2.5 py-1 text-brand hover:bg-blush-soft rounded-r-full"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-brand">
                        {formatLkr(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Gift Wrap + Handwritten Card */}
              <div className="rounded-2xl border border-blush/60 bg-white p-3.5">
                <label className="flex cursor-pointer items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold text-cocoa">
                    <Gift size={15} className="text-brand" />
                    Add Signature EVLIA Gift Wrap & Ribbon (+{formatLkr(SITE.giftWrapFee)})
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
                    placeholder="Write your handwritten gift card note here..."
                    className="mt-2.5 w-full rounded-xl border border-blush bg-cream px-3 py-2 text-xs text-cocoa outline-none focus:border-brand"
                  />
                )}
              </div>

              {/* Promo Code */}
              <div className="rounded-2xl border border-blush/60 bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <Tag size={14} className="text-brand" />
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Promo code (try EVLIA10)"
                    className="flex-1 bg-transparent text-xs text-cocoa outline-none uppercase placeholder:normal-case"
                  />
                  {promoCode ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearPromo();
                        setCodeInput("");
                      }}
                      className="text-xs font-semibold text-brand hover:underline"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={applyPromo}
                      disabled={checkingPromo}
                      className="rounded-full bg-blush-soft px-3 py-1 text-xs font-semibold text-brand hover:bg-blush"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {promoCode && (
                  <p className="mt-1.5 text-[11px] font-medium text-sage-dark">
                    Code <strong>{promoCode}</strong> applied — saving {formatLkr(promoDiscount)}!
                  </p>
                )}
                {promoError && <p className="mt-1.5 text-[11px] text-red-600">{promoError}</p>}
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-blush/70 bg-white p-5">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-cocoa/75">
                <span>Subtotal</span>
                <span>{formatLkr(subtotal)}</span>
              </div>
              {giftWrap && (
                <div className="flex justify-between text-cocoa/75">
                  <span>EVLIA Gift Wrap</span>
                  <span>{formatLkr(giftWrapCost)}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between font-medium text-sage-dark">
                  <span>Promo ({promoCode})</span>
                  <span>-{formatLkr(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-blush/50 pt-2 text-base font-bold text-brand">
                <span>Estimated Total</span>
                <span>{formatLkr(total)}</span>
              </div>
              <p className="text-[11px] text-cocoa/60">
                Or 3 × {formatLkr(Math.ceil(total / 3))} interest-free with Koko / Mintpay
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeCart}
                className="btn-secondary w-full py-2.5 text-xs"
              >
                View Full Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn-primary w-full py-2.5 text-xs"
              >
                Checkout Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
