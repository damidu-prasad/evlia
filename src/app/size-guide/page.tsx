import Link from "next/link";
import { Ruler, Sparkles, Droplets } from "lucide-react";
import { AGE_STAGES } from "@/lib/site";

export const metadata = {
  title: "Baby Size & Fabric Care Guide",
  description: "EVLIA Sri Lanka baby clothing height/weight size chart (0-3M to 2-3Y) and gentle organic muslin wash instructions.",
};

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <div className="rounded-3xl border border-blush bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
              EVLIA Fit Reference
            </p>
            <h1 className="font-heading text-4xl font-bold text-brand">
              Baby Size &amp; Fabric Care Guide
            </h1>
          </div>
          <Link href="/ai-studio" className="btn-primary gap-1.5 text-xs">
            <Sparkles size={14} /> Use AI Size Predictor
          </Link>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-cocoa/80">
          Every EVLIA piece is cut with a generous tropical comfort &amp; diaper allowance so your little one stays cool and gets 3–5 months of joyful wear. If your baby is between sizes, we recommend sizing up.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-blush/70">
          <table className="w-full text-left text-xs">
            <thead className="bg-blush-soft/70 text-brand">
              <tr>
                <th className="px-4 py-3 font-bold">EVLIA Size</th>
                <th className="px-4 py-3 font-bold">Stage / Pose</th>
                <th className="px-4 py-3 font-bold">Height (cm)</th>
                <th className="px-4 py-3 font-bold">Weight (kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blush/40 bg-white">
              {AGE_STAGES.map((s) => (
                <tr key={s.key}>
                  <td className="px-4 py-3 font-bold text-brand">{s.label}</td>
                  <td className="px-4 py-3">{s.pose}</td>
                  <td className="px-4 py-3">{s.heightRange}</td>
                  <td className="px-4 py-3">{s.weightRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-blush bg-white p-6">
          <div className="flex items-center gap-2 text-brand">
            <Ruler size={18} />
            <h2 className="font-heading text-2xl font-bold">How to Measure at Home</h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-cocoa/80">
            <li><strong>Height:</strong> Lay your baby gently on a flat mat and measure from top of head to heel.</li>
            <li><strong>Weight:</strong> Use your most recent clinic / CHDR card weight (kg).</li>
            <li><strong>Cloth Diaper Users:</strong> Our rompers include extra bubble gusset room; size up only if near the upper weight limit.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-blush bg-white p-6">
          <div className="flex items-center gap-2 text-brand">
            <Droplets size={18} />
            <h2 className="font-heading text-2xl font-bold">Gentle Organic Fabric Care</h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-cocoa/80">
            <li>Cold gentle cycle or hand wash using fragrance-free baby detergent.</li>
            <li>Line dry in natural shade to protect botanical terracotta &amp; sage hues.</li>
            <li>Avoid bleach or high-heat tumble drying; muslin blooms softer naturally after each wash.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
