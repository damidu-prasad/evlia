import Link from "next/link";
import { Heart, ShieldCheck, Leaf, Sparkles } from "lucide-react";

export const metadata = {
  title: "About EVLIA",
  description: "The story behind EVLIA — Sri Lanka's gentle organic baby clothing boutique crafted for tropical comfort.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-10">
      <div className="grid items-center gap-8 rounded-[2rem] border border-blush bg-white p-6 shadow-soft md:grid-cols-2 md:p-10">
        <div>
          <span className="badge-trust">Born in Colombo · Loved Islandwide</span>
          <h1 className="mt-3 font-heading text-4xl font-bold text-brand sm:text-5xl">
            Dressing Little Moments in Cloud-Soft Organic Cotton
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-cocoa/80">
            EVLIA was created by Sri Lankan parents who wanted breathable, ultra-gentle everyday baby clothing suited for our warm, humid island climate — without synthetic fabrics, irritating neck tags, or harsh chemical dyes.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cocoa/80">
            Every EVLIA garment is tested on real Sri Lankan babies and photographed in warm natural daylight so you can see authentic woven textures and true age-matched fits before your parcel ever arrives.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/shop" className="btn-primary text-xs">Explore Collection</Link>
            <Link href="/ai-studio" className="btn-secondary text-xs">Try AI Studio</Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border-4 border-cream shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg"
            alt="EVLIA 100% Organic Double-Gauze Cotton Muslin Texture"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Leaf,
            title: "100% Organic & Breathable",
            text: "GOTS-certified double-gauze cotton muslin and Belgian baby linen that stay cool in Sri Lankan tropical heat and soften after every wash.",
          },
          {
            icon: ShieldCheck,
            title: "Pediatric Skin-Safety First",
            text: "AZO-free botanical earth tones, nickel-free snaps, natural coconut buttons, and tagless flatlock seams safe for sensitive newborn skin.",
          },
          {
            icon: Heart,
            title: "Real Babies, Zero Cartoons",
            text: "Our Real Baby Fit-On Studio lets parents inspect exact drape, diaper room, and growth allowance across 5 real developmental stages.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blush-soft text-brand">
              <Icon size={20} />
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold text-brand">{title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-cocoa/80">{text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-brand p-8 text-center text-cream">
        <Sparkles size={22} className="mx-auto text-blush" />
        <h2 className="mt-2 font-heading text-3xl font-bold text-cream">
          Need a Custom Sibling Set or Baby Shower Hamper?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-xs text-cream/85">
          Our Colombo studio tailors small-batch custom requests and bespoke keepsake boxes with handwritten cards.
        </p>
        <Link
          href="/request"
          className="mt-5 inline-flex rounded-full bg-cream px-6 py-3 text-xs font-bold text-brand hover:bg-blush-soft"
        >
          Request a Custom Order
        </Link>
      </div>
    </div>
  );
}
