import { SITE } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "EVLIA Sri Lanka Privacy Policy compliant with Personal Data Protection Act (PDPA) and payment gateway standards.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-3xl border border-blush bg-white p-6 shadow-sm md:p-10 space-y-5 text-xs leading-relaxed text-cocoa/85">
        <h1 className="font-heading text-4xl font-bold text-brand">Privacy Policy</h1>
        <p className="text-cocoa/60">Last Updated: December 2026 · EVLIA Baby Boutique Sri Lanka</p>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">1. Information We Collect</h2>
          <p className="mt-1">
            When you place an order, create a Baby Profile, or submit a custom request on EVLIA, we collect only the details required to fulfill your order: your name, phone/WhatsApp number, delivery address, optional email, and optional baby height/weight/birthday measurements you choose to save.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">2. Payment Security</h2>
          <p className="mt-1">
            All card and installment transactions are processed securely by PCI-DSS compliant Sri Lankan payment gateways (PayHere, Koko, and Mintpay). EVLIA never stores your credit/debit card numbers or CVV codes on our servers.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">3. Delivery &amp; WhatsApp Updates</h2>
          <p className="mt-1">
            We share only your delivery name, phone number, and street address with our trusted islandwide courier partners (Domex, Koombiyo, PromptXP, Pronto) to deliver your parcel and send live tracking updates via WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-2xl font-bold text-brand">4. Contact &amp; Data Deletion</h2>
          <p className="mt-1">
            You may request access to, correction of, or deletion of your account and Baby Profile data at any time by emailing <strong>{SITE.email}</strong> or messaging <strong>{SITE.phoneDisplay}</strong>.
          </p>
        </section>
      </div>
    </article>
  );
}
