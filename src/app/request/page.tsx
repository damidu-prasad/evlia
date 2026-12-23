"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles, Upload, CheckCircle2, MessageCircle } from "lucide-react";
import { AGE_STAGES, whatsappLink } from "@/lib/site";

function RequestFormInner() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    whatsappNumber: "",
    babyAgeSize: searchParams.get("size") || "6-12M",
    requestType: searchParams.get("sku")
      ? "Out-of-Stock Size Restock"
      : "Custom Shade / Bespoke Outfit",
    itemSkuOrType: searchParams.get("item")
      ? `${searchParams.get("sku") || ""} ${searchParams.get("item")}`.trim()
      : "",
    preferredColors: searchParams.get("color") || "Warm Terracotta / Natural Ivory",
    quantity: 1,
    budgetRange: "Rs. 4,000 – Rs. 8,000",
    notes: "",
    referencePhoto: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedReq, setSubmittedReq] = useState<{ requestNumber: string } | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data?.url) {
      setForm((prev) => ({ ...prev, referencePhoto: data.url }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.request) setSubmittedReq(data.request);
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedReq) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 text-center">
        <div className="rounded-[2rem] border border-blush bg-white p-8 shadow-soft">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/25 text-sage-dark">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="mt-4 font-heading text-4xl font-bold text-brand">
            Request Received!
          </h1>
          <p className="mt-2 text-sm text-cocoa/80">
            Your Request Reference is{" "}
            <strong className="rounded-full bg-blush-soft px-3 py-1 text-brand">
              {submittedReq.requestNumber}
            </strong>
          </p>
          <p className="mt-3 text-xs leading-relaxed text-cocoa/70">
            Our Colombo studio team has logged your custom request in our system and will send you a personalized WhatsApp quote &amp; fabric swatches within 2–4 hours.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(
                `Hi EVLIA! I just submitted custom request ${submittedReq.requestNumber} for ${form.itemSkuOrType || form.requestType} (${form.babyAgeSize}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-bold text-white"
            >
              <MessageCircle size={15} />
              Fast-Track on WhatsApp
            </a>
            <Link href="/shop" className="btn-secondary text-xs">
              Back to Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="rounded-3xl border border-blush/70 bg-gradient-to-r from-blush-soft/75 via-cream to-white p-6 md:p-8">
        <span className="badge-trust">
          <Sparkles size={12} className="mr-1.5" />
          Strict EVLIA Boutique Craftsmanship
        </span>
        <h1 className="mt-2 font-heading text-3xl font-bold text-brand sm:text-4xl">
          Request an Item / Custom Order
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-cocoa/80 sm:text-sm">
          Need an out-of-stock EVLIA size, an alternate botanical shade, custom baby name embroidery, sibling matching outfits, or a special 1st birthday / Avurudu set? Tell us below and we&apos;ll send a personalized WhatsApp quote.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-3xl border border-blush/70 bg-white p-6 shadow-sm md:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-cocoa">Your Name *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Sachini Mendis"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-cocoa">WhatsApp Number *</label>
            <input
              required
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              placeholder="077 123 4567"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs font-semibold text-cocoa">Request Type</label>
            <select
              value={form.requestType}
              onChange={(e) => setForm({ ...form, requestType: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-brand"
            >
              <option>Out-of-Stock Size Restock</option>
              <option>Alternate Shade / Color</option>
              <option>Name Embroidery Personalization</option>
              <option>Sibling Matching Outfits</option>
              <option>1st Birthday / Special Event Outfit</option>
              <option>Custom Baby Shower Gift Hamper</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-cocoa">Baby Age / Size</label>
            <select
              value={form.babyAgeSize}
              onChange={(e) => setForm({ ...form, babyAgeSize: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-brand"
            >
              {AGE_STAGES.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label} ({s.note})
                </option>
              ))}
              <option value="Custom Measurements">Custom Measurements</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-cocoa">Quantity</label>
            <input
              type="number"
              min={1}
              max={20}
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-cocoa">Item Type or EVLIA SKU *</label>
            <input
              required
              value={form.itemSkuOrType}
              onChange={(e) => setForm({ ...form, itemSkuOrType: e.target.value })}
              placeholder="e.g., EVL-RMP-001 or Smocked Frock"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-cocoa">Preferred Colors</label>
            <input
              value={form.preferredColors}
              onChange={(e) => setForm({ ...form, preferredColors: e.target.value })}
              placeholder="e.g., Warm Terracotta, Sage, Cream"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-cocoa">Budget Range</label>
            <select
              value={form.budgetRange}
              onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-brand"
            >
              <option>Rs. 3,000 – Rs. 5,000</option>
              <option>Rs. 4,000 – Rs. 8,000</option>
              <option>Rs. 8,000 – Rs. 15,000</option>
              <option>Rs. 15,000+ (Heirloom / Sibling Set)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-cocoa">
              Optional Reference Photo (Color / Embroidery Idea)
            </label>
            <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand/50 bg-blush-soft/30 px-4 py-2.5 text-xs font-semibold text-brand hover:bg-blush-soft/60">
              <Upload size={14} />
              {form.referencePhoto ? "Photo Attached ✓" : "Upload Reference Photo"}
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>
        </div>

        {form.referencePhoto && (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={form.referencePhoto}
              alt="Reference preview"
              className="h-20 w-20 rounded-xl border border-blush object-cover"
            />
            <button
              type="button"
              onClick={() => setForm({ ...form, referencePhoto: "" })}
              className="text-xs font-semibold text-brand hover:underline"
            >
              Remove photo
            </button>
          </div>
        )}

        <div>
          <label className="text-xs font-semibold text-cocoa">
            Additional Notes (Event Date, Embroidery Name, Special Details)
          </label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Share your event date, embroidery text, or baby measurements..."
            className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>

        <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5">
          {submitting ? "Sending Request to Studio..." : "Submit Request & Get WhatsApp Quote"}
        </button>
      </form>
    </div>
  );
}

export default function RequestItemPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-brand">Loading request form...</div>}>
      <RequestFormInner />
    </Suspense>
  );
}
