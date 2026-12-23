import Link from "next/link";
import { Truck, RefreshCw, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Shipping, Returns & Size Exchange Policy",
  description: "EVLIA Sri Lanka islandwide courier timelines, district rates, and 7-day easy baby size exchange policy.",
};

export default function ShippingReturnsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-3xl border border-blush bg-white p-6 shadow-sm md:p-10 space-y-6 text-xs leading-relaxed text-cocoa/85">
        <h1 className="font-heading text-4xl font-bold text-brand">
          Shipping, Returns &amp; Size Exchange Policy
        </h1>

        <section className="rounded-2xl bg-blush-soft/50 p-5">
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
            <Truck size={18} /> Islandwide Sri Lanka Delivery
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-4">
            <li><strong>FREE Delivery</strong> on all orders over <strong>Rs. 7,500</strong> anywhere in Sri Lanka.</li>
            <li><strong>Colombo Same-Day Express:</strong> Rs. 650 (for orders placed before 2:00 PM).</li>
            <li><strong>Colombo &amp; Suburbs Standard:</strong> Rs. 350 – Rs. 400 (1 working day).</li>
            <li><strong>Outstation Districts (All 25 Districts):</strong> Rs. 450 – Rs. 600 (1–3 working days via Domex, Koombiyo, PromptXP, or Pronto).</li>
          </ul>
        </section>

        <section>
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
            <RefreshCw size={18} /> 7-Day Easy Size Exchange
          </h2>
          <p className="mt-2">
            Babies grow quickly! If your chosen size feels too snug or roomy, we happily exchange unworn, unwashed items in original packaging with tags attached within <strong>7 days of delivery</strong>. Simply message us on WhatsApp with your Order ID and desired size.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-brand">
            <ShieldCheck size={18} /> Damaged or Incorrect Items &amp; Refunds
          </h2>
          <p className="mt-2">
            If you ever receive a defective or incorrect item, EVLIA covers 100% of return &amp; replacement courier charges, or issues a full refund within 3–5 business days to your original payment method (PayHere / Koko / Bank Transfer).
          </p>
        </section>

        <div className="pt-2">
          <Link href="/track-order" className="btn-primary text-xs">
            Track an Existing Order
          </Link>
        </div>
      </div>
    </article>
  );
}
