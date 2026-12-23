import { SITE } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "EVLIA Sri Lanka Terms and Conditions for online orders, custom requests, and payments.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-3xl border border-blush bg-white p-6 shadow-sm md:p-10 space-y-5 text-xs leading-relaxed text-cocoa/85">
        <h1 className="font-heading text-4xl font-bold text-brand">Terms &amp; Conditions</h1>
        <p className="text-cocoa/60">Effective Date: December 2026 · EVLIA Sri Lanka ({SITE.address})</p>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">1. Pricing &amp; Currency</h2>
          <p className="mt-1">
            All prices listed on EVLIA are in Sri Lankan Rupees (LKR / Rs.) and include applicable local taxes. Delivery fees are calculated transparently based on your Sri Lankan district prior to checkout.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">2. Orders &amp; Stock Availability</h2>
          <p className="mt-1">
            Because EVLIA crafts small-batch organic clothing sold across both our website and WhatsApp channel, stock is reserved immediately upon order confirmation. If an unforeseen stock conflict occurs, we will notify you within 2 hours for a full refund or priority restock.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">3. Payment Gateways</h2>
          <p className="mt-1">
            We accept Cash on Delivery (COD), PayHere (Visa/Master/Genie/FriMi), Koko, and Mintpay. Installment eligibility is governed by Koko / Mintpay&apos;s respective terms.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">4. Custom &amp; Embroidered Orders</h2>
          <p className="mt-1">
            Bespoke items requested through our Custom Order flow require quote approval via WhatsApp before production begins and are non-refundable unless defective.
          </p>
        </section>
      </div>
    </article>
  );
}
