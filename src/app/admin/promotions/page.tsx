"use client";

import { useEffect, useState } from "react";
import { Plus, Tag } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatLkr } from "@/lib/site";
import type { Coupon } from "@/types";

export default function AdminPromotionsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [form, setForm] = useState({
    code: "",
    description: "",
    discountType: "PERCENT" as "PERCENT" | "FIXED",
    value: 10,
    minOrder: 4000,
  });

  async function load() {
    const res = await fetch("/api/coupons");
    const data = await res.json();
    setCoupons(data.coupons || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function createCoupon(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ code: "", description: "", discountType: "PERCENT", value: 10, minOrder: 4000 });
    await load();
  }

  async function toggleActive(id: string, active: boolean) {
    await fetch("/api/coupons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active: !active }),
    });
    await load();
  }

  return (
    <AdminShell
      title="Gift Boxes & Promo Codes"
      subtitle="Create instant coupon codes verified live in the Cart Drawer and Checkout."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={createCoupon}
          className="space-y-3.5 rounded-3xl border border-blush bg-white p-6 text-xs shadow-sm lg:col-span-5"
        >
          <h2 className="font-heading text-2xl font-bold text-brand">Create New Promo Code</h2>
          <div>
            <label className="block font-bold text-cocoa">Promo Code Name *</label>
            <input
              required
              placeholder="e.g. AVURUDU15"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 font-bold uppercase outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block font-bold text-cocoa">Offer Description *</label>
            <input
              required
              placeholder="e.g. 15% off Avurudu baby outfits"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none focus:border-brand"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block font-bold text-cocoa">Discount Type</label>
              <select
                value={form.discountType}
                onChange={(e) =>
                  setForm({ ...form, discountType: e.target.value as "PERCENT" | "FIXED" })
                }
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-2 py-2.5 outline-none"
              >
                <option value="PERCENT">% Off</option>
                <option value="FIXED">Rs. Off</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-cocoa">Discount Value</label>
              <input
                type="number"
                required
                value={form.value}
                onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-cocoa">Min Order (Rs.)</label>
              <input
                type="number"
                value={form.minOrder}
                onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full gap-1.5 py-3">
            <Plus size={14} /> Launch Promo Code
          </button>
        </form>

        <div className="space-y-3 lg:col-span-7">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-blush/70 bg-white p-4 shadow-sm text-xs"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blush-soft text-brand shrink-0">
                  <Tag size={17} />
                </div>
                <div>
                  <p className="text-base font-bold text-brand">{c.code}</p>
                  <p className="text-cocoa/75">{c.description}</p>
                  <p className="mt-1 text-[11px] text-cocoa/55">
                    {c.discountType === "PERCENT" ? `${c.value}% OFF` : `${formatLkr(c.value)} OFF`} · Min{" "}
                    {formatLkr(c.minOrder)} · Used {c.usageCount} times
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleActive(c.id, c.active)}
                className={`rounded-full px-3.5 py-1.5 font-bold ${
                  c.active
                    ? "bg-sage/30 text-sage-dark"
                    : "bg-cream text-cocoa/50 border border-blush"
                }`}
              >
                {c.active ? "Active" : "Paused"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
