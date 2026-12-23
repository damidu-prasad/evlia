import { Truck, Banknote, CreditCard, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Islandwide Delivery",
    desc: "Fast 1–3 day courier across all 25 districts. Free over Rs. 7,500.",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    desc: "Pay comfortably at your doorstep anywhere in Sri Lanka.",
  },
  {
    icon: CreditCard,
    title: "Koko & Mintpay 3×",
    desc: "Split into 3 interest-free monthly installments or PayHere card.",
  },
  {
    icon: ShieldCheck,
    title: "100% Baby-Safe Fabrics",
    desc: "Breathable GOTS organic cotton muslin, nickel-free snaps & AZO-free dyes.",
  },
];

export function TrustStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-4 rounded-3xl border border-blush/70 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage/25 text-sage-dark">
              <Icon size={20} />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-brand">{title}</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-cocoa/70">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
