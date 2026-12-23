"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, CheckCircle2, Package, Truck, Home, ExternalLink } from "lucide-react";
import { formatDistrictLabel, formatLkr } from "@/lib/site";
import type { Order, StoreSettings } from "@/types";

const STEPS = [
  { key: "CONFIRMED", label: "Confirmed", icon: CheckCircle2 },
  { key: "PACKING", label: "Packing", icon: Package },
  { key: "DISPATCHED", label: "With Courier", icon: Truck },
  { key: "DELIVERED", label: "Delivered", icon: Home },
] as const;

function statusIndex(status: Order["status"]): number {
  if (status === "DELIVERED") return 3;
  if (status === "DISPATCHED") return 2;
  if (status === "PACKING") return 1;
  return 0;
}

function TrackOrderInner() {
  const params = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get("order") || "EVL-2026-1042");
  const [phone, setPhone] = useState(params.get("phone") || "0771234567");
  const [order, setOrder] = useState<Order | null>(null);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(e?: React.FormEvent) {
    e?.preventDefault();
    if (!orderNumber.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(orderNumber.trim())}&phone=${encodeURIComponent(phone.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error || "Order not found.");
      } else {
        setOrder(data.order);
        setSettings(data.settings);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (params.get("order")) lookup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentStep = order ? statusIndex(order.status) : 0;
  const courierUrl =
    order?.courierName && order.trackingNumber && settings?.courierTemplates?.[order.courierName]
      ? settings.courierTemplates[order.courierName].replace("{tracking}", order.trackingNumber)
      : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
          Live Islandwide Delivery Status
        </p>
        <h1 className="mt-1 font-heading text-4xl font-bold text-brand">Track Your EVLIA Order</h1>
        <p className="mt-2 text-xs text-cocoa/75">
          No login required. Enter your Order ID and phone number (works for both Website &amp; WhatsApp orders!).
        </p>
      </div>

      <form
        onSubmit={lookup}
        className="mt-6 grid gap-3 rounded-3xl border border-blush bg-white p-5 shadow-sm sm:grid-cols-12"
      >
        <input
          required
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="Order ID (e.g. EVL-2026-1042)"
          className="rounded-xl border border-blush bg-cream px-4 py-3 text-sm font-semibold outline-none focus:border-brand sm:col-span-5"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (e.g. 0771234567)"
          className="rounded-xl border border-blush bg-cream px-4 py-3 text-sm outline-none focus:border-brand sm:col-span-4"
        />
        <button type="submit" disabled={loading} className="btn-primary gap-1.5 sm:col-span-3">
          <Search size={15} />
          {loading ? "Checking..." : "Track"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 p-4 text-center text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {order && (
        <div className="mt-6 rounded-3xl border border-blush bg-white p-6 shadow-soft md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blush/50 pb-4">
            <div>
              <p className="text-xs text-cocoa/60">Order Number</p>
              <h2 className="font-heading text-2xl font-bold text-brand">{order.orderNumber}</h2>
            </div>
            <span className="rounded-full bg-blush-soft px-4 py-1.5 text-xs font-bold text-brand">
              Status: {order.status}
            </span>
          </div>

          {/* Visual 4-stage pipeline */}
          <div className="mt-6 grid grid-cols-4 gap-2">
            {STEPS.map(({ key, label, icon: Icon }, i) => {
              const reached = i <= currentStep;
              return (
                <div key={key} className="flex flex-col items-center text-center">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all ${
                      reached
                        ? "border-brand bg-brand text-white shadow-soft"
                        : "border-blush bg-cream text-cocoa/40"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <span
                    className={`mt-2 text-[11px] font-semibold ${
                      reached ? "text-brand" : "text-cocoa/45"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Courier Tracking Box */}
          {order.courierName && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sage/20 p-4 text-xs">
              <div>
                <p className="font-bold text-sage-dark">
                  Courier Partner: {order.courierName}
                </p>
                <p className="mt-0.5 text-cocoa">
                  Waybill / Tracking #: <strong>{order.trackingNumber || "Assigning soon"}</strong>
                </p>
              </div>
              {courierUrl && (
                <a
                  href={courierUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
                >
                  Open {order.courierName} Tracking
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          )}

          {/* Items & Address */}
          <div className="mt-6 grid gap-4 border-t border-blush/50 pt-4 text-xs sm:grid-cols-2">
            <div>
              <p className="font-bold text-brand">Delivery Address</p>
              <p className="mt-1 text-cocoa/80">
                {order.customerName} ({order.customerPhone})<br />
                {order.addressLine}, {order.city}, {formatDistrictLabel(order.district)}
              </p>
            </div>
            <div>
              <p className="font-bold text-brand">Items ({order.items.length})</p>
              <ul className="mt-1 space-y-1 text-cocoa/80">
                {order.items.map((it, i) => (
                  <li key={i}>
                    • {it.title} ({it.ageStage}) × {it.quantity} — {formatLkr(it.price * it.quantity)}
                  </li>
                ))}
              </ul>
              <p className="mt-2 font-bold text-brand">Total: {formatLkr(order.total)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-brand">Loading tracker...</div>}>
      <TrackOrderInner />
    </Suspense>
  );
}
