"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  CreditCard,
  Banknote,
  MessageCircle,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import {
  formatDistrictLabel,
  formatLkr,
  SITE,
  SRI_LANKA_DISTRICTS,
  whatsappLink,
} from "@/lib/site";
import type { DeliveryMethod, PaymentMethod, StoreSettings } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    giftWrap,
    giftMessage,
    promoCode,
    promoDiscount,
    user,
    clearCart,
  } = useEvliaStore();

  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const defaultAddr = user?.addresses?.[0];

  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerPhone, setCustomerPhone] = useState(user?.phone || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [addressLine, setAddressLine] = useState(defaultAddr?.addressLine || "");
  const [city, setCity] = useState(defaultAddr?.city || "");
  const [district, setDistrict] = useState(defaultAddr?.district || "Colombo");
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("STANDARD");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => {});
  }, []);

  const districtFees = settings?.districtFees || SRI_LANKA_DISTRICTS;
  const freeThreshold = settings?.freeShippingThreshold ?? SITE.freeShippingThreshold;
  const colomboExpressFee = settings?.colomboExpressFee ?? SITE.colomboExpressFee;
  const giftWrapFee = giftWrap ? settings?.giftWrapFee ?? SITE.giftWrapFee : 0;

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const baseDistrictFee = districtFees[district] ?? 450;
  const shippingFee =
    deliveryMethod === "COLOMBO_EXPRESS"
      ? colomboExpressFee
      : subtotal >= freeThreshold
      ? 0
      : baseDistrictFee;

  const total = Math.max(0, subtotal + shippingFee + giftWrapFee - promoDiscount);

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    setPlacing(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: "WEBSITE",
          customerName,
          customerPhone,
          customerEmail,
          addressLine,
          city,
          district,
          deliveryMethod,
          paymentMethod,
          shippingFee,
          discount: promoDiscount,
          giftWrapFee,
          giftMessage: giftWrap ? giftMessage : undefined,
          promoCode: promoCode || undefined,
          items: cart.map((c) => ({
            productId: c.productId,
            slug: c.slug,
            sku: c.sku,
            title: c.title,
            ageStage: c.ageStage,
            colorName: c.colorName,
            colorHex: c.colorHex,
            price: c.price,
            quantity: c.quantity,
            image: c.image,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place order.");
        return;
      }
      clearCart();
      router.push(`/order-success/${data.order.orderNumber}`);
    } catch {
      setError("Network error while creating order.");
    } finally {
      setPlacing(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">Your Bag is Empty</h1>
        <p className="mt-2 text-xs text-cocoa/70">Add soft baby outfits before heading to checkout.</p>
        <Link href="/shop" className="btn-primary mt-5 text-xs">
          Return to Shop
        </Link>
      </div>
    );
  }

  const waFallbackMsg = `Hi EVLIA! Please help me place this order:\n${cart
    .map((c) => `• ${c.title} (${c.ageStage}, ${c.colorName}) × ${c.quantity}`)
    .join("\n")}\nTotal: ${formatLkr(total)} (${district})`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-heading text-4xl font-bold text-brand">Checkout</h1>
          <p className="text-xs text-cocoa/70">
            Guest checkout friendly — no registration required. Islandwide Sri Lanka delivery.
          </p>
        </div>
        <span className="badge-trust">
          <Lock size={12} className="mr-1" />
          SSL Encrypted Checkout
        </span>
      </div>

      <form onSubmit={handlePlaceOrder} className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: 3-Step Clean Form */}
        <div className="space-y-6 lg:col-span-7">
          {/* Step 1: Contact & Delivery Address */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-brand">
              1. Contact &amp; Sri Lanka Delivery Address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-cocoa">Full Name *</label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Dilani Perera"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-cocoa">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="077 123 4567"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-cocoa">
                  Email (Optional for Invoice)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-cocoa">Street Address *</label>
                <input
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="House No., Street Name, Lane"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-cocoa">City / Town *</label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Dehiwala / Kandy"
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-cocoa">
                  Sri Lanka District (Auto Shipping Fee) *
                </label>
                <select
                  value={district}
                  onChange={(e) => {
                    const next = e.target.value;
                    setDistrict(next);
                    if (next !== "Colombo" && deliveryMethod === "COLOMBO_EXPRESS") {
                      setDeliveryMethod("STANDARD");
                    }
                  }}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-brand"
                >
                  {Object.keys(districtFees).map((d) => (
                    <option key={d} value={d}>
                      {formatDistrictLabel(d)} ({formatLkr(districtFees[d])})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Step 2: Delivery Method */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-brand">2. Delivery Method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod("STANDARD")}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  deliveryMethod === "STANDARD"
                    ? "border-brand bg-blush-soft/55 shadow-sm"
                    : "border-blush bg-cream"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-brand">
                    <Truck size={16} />
                    Standard Islandwide Courier
                  </span>
                  <span className="text-xs font-bold text-cocoa">
                    {subtotal >= freeThreshold ? "FREE" : formatLkr(baseDistrictFee)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cocoa/70">
                  1–3 working days via Domex / Koombiyo / PromptXP with live tracking.
                </p>
              </button>

              <button
                type="button"
                disabled={district !== "Colombo"}
                onClick={() => setDeliveryMethod("COLOMBO_EXPRESS")}
                className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all disabled:opacity-45 ${
                  deliveryMethod === "COLOMBO_EXPRESS"
                    ? "border-brand bg-blush-soft/55 shadow-sm"
                    : "border-blush bg-cream"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm font-bold text-brand">Same-Day Colombo Express</span>
                  <span className="text-xs font-bold text-cocoa">{formatLkr(colomboExpressFee)}</span>
                </div>
                <p className="mt-1 text-xs text-cocoa/70">
                  {district === "Colombo"
                    ? "Delivered within 4 hours for orders before 2:00 PM."
                    : "Select Colombo district to enable Same-Day Express."}
                </p>
              </button>
            </div>
          </section>

          {/* Step 3: Payment Method */}
          <section className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-brand">3. Payment Method</h2>
            <div className="mt-4 space-y-2.5">
              {(
                [
                  {
                    id: "COD",
                    title: "Cash on Delivery (COD)",
                    sub: "Pay in cash to the courier upon receiving your EVLIA parcel.",
                    icon: Banknote,
                  },
                  {
                    id: "PAYHERE",
                    title: "Card / Genie / FriMi / Bank Transfer (PayHere)",
                    sub: "Visa, MasterCard, LankaQR & instant local bank transfer via PayHere Sri Lanka.",
                    icon: CreditCard,
                  },
                  {
                    id: "KOKO",
                    title: `Koko — 3 Interest-Free Installments (${formatLkr(Math.ceil(total / 3))} / mo)`,
                    sub: "Pay 1/3 today and the rest over 2 months with 0% interest.",
                    icon: CheckCircle2,
                  },
                  {
                    id: "MINTPAY",
                    title: `Mintpay — 3 Interest-Free Payments (${formatLkr(Math.ceil(total / 3))} / mo)`,
                    sub: "Split seamlessly with Mintpay Sri Lanka.",
                    icon: ShieldCheck,
                  },
                ] as const
              ).map(({ id, title, sub, icon: Icon }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                    paymentMethod === id
                      ? "border-brand bg-blush-soft/55"
                      : "border-blush/70 bg-cream"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === id}
                    onChange={() => setPaymentMethod(id)}
                    className="mt-1 accent-brand"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm font-bold text-brand">
                      <Icon size={16} />
                      <span>{title}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-cocoa/70">{sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Sticky Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-blush/70 bg-white p-6 shadow-soft">
            <h2 className="font-heading text-2xl font-bold text-brand">Order Summary</h2>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {cart.map((c) => (
                <div key={c.key} className="flex items-center gap-3 text-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} className="h-14 w-12 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-cocoa">{c.title}</p>
                    <p className="text-cocoa/65">
                      {c.ageStage} · {c.colorName} × {c.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-brand">{formatLkr(c.price * c.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-blush/60 pt-4 text-xs">
              <div className="flex justify-between text-cocoa/80">
                <span>Subtotal</span>
                <span>{formatLkr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-cocoa/80">
                <span>Shipping ({formatDistrictLabel(district)})</span>
                <span className={shippingFee === 0 ? "font-bold text-sage-dark" : ""}>
                  {shippingFee === 0 ? "FREE" : formatLkr(shippingFee)}
                </span>
              </div>
              {giftWrap && (
                <div className="flex justify-between text-cocoa/80">
                  <span>Keepsake Gift Wrap + Card</span>
                  <span>{formatLkr(giftWrapFee)}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between font-semibold text-sage-dark">
                  <span>Promo ({promoCode})</span>
                  <span>-{formatLkr(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-blush/60 pt-3 text-lg font-bold text-brand">
                <span>Total Payable</span>
                <span>{formatLkr(total)}</span>
              </div>
            </div>

            {error && <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={placing}
              className="btn-primary mt-5 w-full py-3.5 text-sm"
            >
              {placing ? "Confirming Order & Locking Stock..." : `Place Order · ${formatLkr(total)}`}
            </button>

            <div className="mt-4 border-t border-blush/50 pt-4 text-center">
              <p className="text-[11px] text-cocoa/65">Need help or prefer ordering in Sinhala / Singlish?</p>
              <a
                href={whatsappLink(waFallbackMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#1f9d55] hover:underline"
              >
                <MessageCircle size={15} />
                Need help? Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
