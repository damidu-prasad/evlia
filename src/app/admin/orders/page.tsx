"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Sparkles,
  MessageCircle,
  Printer,
  CheckCircle2,
  Truck,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  formatDistrictLabel,
  formatLkr,
  SRI_LANKA_DISTRICTS,
  whatsappLink,
} from "@/lib/site";
import type {
  AgeStageKey,
  CourierName,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
} from "@/types";

const PIPELINE: OrderStatus[] = ["NEW", "CONFIRMED", "PACKING", "DISPATCHED", "DELIVERED"];

function AdminOrdersInner() {
  const params = useSearchParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<string>(params.get("filter") || "ALL");

  // Modals
  const [showQuickWA, setShowQuickWA] = useState(params.get("action") === "quick-wa");
  const [showAIParse, setShowAIParse] = useState(params.get("action") === "ai-parse");
  const [printOrder, setPrintOrder] = useState<Order | null>(null);

  // Quick WhatsApp Order state
  const [waForm, setWaForm] = useState({
    customerName: "",
    customerPhone: "",
    addressLine: "",
    city: "",
    district: "Colombo",
    paymentMethod: "COD" as PaymentMethod,
    productId: "",
    ageStage: "6-12M" as AgeStageKey,
    quantity: 1,
  });

  // AI WhatsApp Chat Parser state
  const [rawChat, setRawChat] = useState(
    "Hi akki mata Terracotta muslin romper 6-12M ekak one. Name Kavindi Silva, 24 High Level Rd Maharagama, 0774561234. COD puluwanda?"
  );
  const [parsing, setParsing] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<{
    customerName: string;
    customerPhone: string;
    addressLine: string;
    city: string;
    district: string;
    paymentMethod: PaymentMethod;
    shippingFee: number;
    rawWhatsappMessage: string;
    items: Order["items"];
    confidence: number;
    detectedLanguage: string;
  } | null>(null);

  async function loadAll() {
    const [oRes, pRes] = await Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
    ]);
    setOrders(oRes.orders || []);
    setProducts(pRes.products || []);
    if (pRes.products?.[0] && !waForm.productId) {
      setWaForm((prev) => ({ ...prev, productId: pRes.products[0].id }));
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function updateOrder(
    orderId: string,
    patch: { status?: OrderStatus; courierName?: CourierName; trackingNumber?: string }
  ) {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, ...patch }),
    });
    const data = await res.json();
    if (data.order) {
      setOrders((prev) => prev.map((o) => (o.id === data.order.id ? data.order : o)));
    }
  }

  async function submitQuickWhatsAppOrder(e: React.FormEvent) {
    e.preventDefault();
    const prod = products.find((p) => p.id === waForm.productId) || products[0];
    if (!prod) return;
    const shipFee =
      prod.price * waForm.quantity >= 7500
        ? 0
        : SRI_LANKA_DISTRICTS[waForm.district] ?? 450;

    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: "WHATSAPP_MANUAL",
        status: "CONFIRMED",
        customerName: waForm.customerName,
        customerPhone: waForm.customerPhone,
        addressLine: waForm.addressLine,
        city: waForm.city || formatDistrictLabel(waForm.district),
        district: waForm.district,
        paymentMethod: waForm.paymentMethod,
        shippingFee: shipFee,
        items: [
          {
            productId: prod.id,
            slug: prod.slug,
            sku: prod.sku,
            title: prod.title,
            ageStage: waForm.ageStage,
            colorName: prod.colors[0]?.name || "Natural",
            colorHex: prod.colors[0]?.hex || "#9E3520",
            price: prod.price,
            quantity: waForm.quantity,
            image: prod.images[0],
          },
        ],
      }),
    });
    setShowQuickWA(false);
    setWaForm((prev) => ({ ...prev, customerName: "", customerPhone: "", addressLine: "", city: "" }));
    await loadAll();
  }

  async function runAIParser() {
    setParsing(true);
    try {
      const res = await fetch("/api/ai/parse-whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: rawChat }),
      });
      const data = await res.json();
      setParsedPreview(data.parsed || null);
    } finally {
      setParsing(false);
    }
  }

  async function saveParsedOrder(approveImmediately: boolean) {
    if (!parsedPreview) return;
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: "WHATSAPP_AI_DRAFT",
        status: approveImmediately ? "CONFIRMED" : "DRAFT",
        ...parsedPreview,
      }),
    });
    setParsedPreview(null);
    setShowAIParse(false);
    await loadAll();
  }

  const visibleOrders = orders.filter((o) => {
    if (filter === "DRAFT") return o.status === "DRAFT";
    if (filter === "WEBSITE") return o.channel === "WEBSITE";
    if (filter === "WHATSAPP") return o.channel !== "WEBSITE";
    return true;
  });

  return (
    <AdminShell
      title="Unified Orders Hub"
      subtitle="Website Orders + Manual WhatsApp Orders + AI-Parsed WhatsApp Drafts in one stock-synced pipeline."
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { key: "ALL", label: `All (${orders.length})` },
            {
              key: "DRAFT",
              label: `AI Drafts (${orders.filter((o) => o.status === "DRAFT").length})`,
            },
            {
              key: "WEBSITE",
              label: `Website (${orders.filter((o) => o.channel === "WEBSITE").length})`,
            },
            {
              key: "WHATSAPP",
              label: `WhatsApp (${orders.filter((o) => o.channel !== "WEBSITE").length})`,
            },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                filter === f.key
                  ? "bg-brand text-white shadow-soft"
                  : "border border-blush bg-white text-cocoa"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowAIParse(true)}
            className="btn-secondary gap-1.5 py-2 text-xs"
          >
            <Sparkles size={14} /> AI Parse WhatsApp Chat
          </button>
          <button
            type="button"
            onClick={() => setShowQuickWA(true)}
            className="btn-primary gap-1.5 py-2 text-xs"
          >
            <Plus size={14} /> Quick WhatsApp Order
          </button>
        </div>
      </div>

      {/* Unified Orders Cards */}
      <div className="mt-6 space-y-4">
        {visibleOrders.map((ord) => (
          <div
            key={ord.id}
            className={`rounded-3xl border bg-white p-5 shadow-sm ${
              ord.status === "DRAFT" ? "border-brand bg-blush-soft/25" : "border-blush/70"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-blush/50 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-2xl font-bold text-brand">
                    {ord.orderNumber}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      ord.channel === "WEBSITE"
                        ? "bg-sage/25 text-sage-dark"
                        : "bg-[#25D366]/15 text-[#178a43]"
                    }`}
                  >
                    {ord.channel.replace(/_/g, " ")}
                  </span>
                  <span className="rounded-full bg-blush-soft px-2.5 py-0.5 text-[10px] font-bold text-brand">
                    {ord.paymentMethod} · {ord.paymentStatus}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cocoa">
                  <strong>{ord.customerName}</strong> ({ord.customerPhone}) — {ord.addressLine},{" "}
                  {ord.city}, {formatDistrictLabel(ord.district)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-brand">{formatLkr(ord.total)}</p>
                <button
                  type="button"
                  onClick={() => setPrintOrder(ord)}
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-cocoa/75 hover:text-brand"
                >
                  <Printer size={12} /> Shipping Label / Invoice
                </button>
              </div>
            </div>

            {ord.rawWhatsappMessage && (
              <div className="mt-3 rounded-2xl border border-blush bg-white p-3 text-xs italic text-cocoa/80">
                <strong className="not-italic text-brand">Original WhatsApp Message:</strong> &ldquo;
                {ord.rawWhatsappMessage}&rdquo;
              </div>
            )}

            {/* Items */}
            <div className="mt-3 flex flex-wrap gap-2">
              {ord.items.map((it, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-xl border border-blush/60 bg-cream px-3 py-1.5 text-xs"
                >
                  <span className="font-bold text-brand">{it.ageStage}</span>
                  <span>{it.title}</span>
                  <span className="text-cocoa/60">×{it.quantity}</span>
                </div>
              ))}
            </div>

            {/* One-Tap Status Pipeline */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {ord.status === "DRAFT" ? (
                <button
                  type="button"
                  onClick={() => updateOrder(ord.id, { status: "CONFIRMED" })}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white shadow-soft hover:bg-brand-dark"
                >
                  <CheckCircle2 size={14} /> Approve AI Draft &amp; Deduct Stock
                </button>
              ) : (
                PIPELINE.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateOrder(ord.id, { status: st })}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all ${
                      ord.status === st
                        ? "bg-brand text-white shadow-sm"
                        : "border border-blush bg-cream text-cocoa hover:bg-blush-soft"
                    }`}
                  >
                    {st}
                  </button>
                ))
              )}
            </div>

            {/* Courier & Tracking Assignment + 1-Tap WhatsApp Tracking Alert */}
            <div className="mt-4 grid gap-2.5 border-t border-blush/50 pt-3 text-xs sm:grid-cols-12">
              <div className="flex items-center gap-2 sm:col-span-4">
                <Truck size={15} className="text-brand shrink-0" />
                <select
                  value={ord.courierName || ""}
                  onChange={(e) =>
                    updateOrder(ord.id, {
                      courierName: (e.target.value || undefined) as CourierName | undefined,
                    })
                  }
                  className="w-full rounded-xl border border-blush bg-cream px-3 py-2 font-semibold outline-none"
                >
                  <option value="">Select Courier...</option>
                  <option value="Domex">Domex</option>
                  <option value="Koombiyo">Koombiyo</option>
                  <option value="PromptXP">PromptXP</option>
                  <option value="Pronto">Pronto</option>
                </select>
              </div>
              <input
                defaultValue={ord.trackingNumber || ""}
                onBlur={(e) => updateOrder(ord.id, { trackingNumber: e.target.value })}
                placeholder="Enter Waybill / Tracking #"
                className="rounded-xl border border-blush bg-cream px-3 py-2 outline-none focus:border-brand sm:col-span-4"
              />
              <a
                href={whatsappLink(
                  `Hi ${ord.customerName}! Your EVLIA order ${ord.orderNumber} is now ${ord.status}.${
                    ord.courierName
                      ? ` Dispatched via ${ord.courierName} (Tracking #: ${ord.trackingNumber || "Pending"}).`
                      : ""
                  } Thank you for shopping with EVLIA!`,
                  ord.customerPhone
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 font-bold text-white hover:opacity-95 sm:col-span-4"
              >
                <MessageCircle size={14} /> Send WhatsApp Update
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Modal 1: Quick Add WhatsApp Order (Clearly Labeled Fields) */}
      {showQuickWA && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={submitQuickWhatsAppOrder}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-3.5 text-xs"
          >
            <div className="flex items-center justify-between border-b border-blush pb-3">
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand">Quick Add WhatsApp Order</h2>
                <p className="text-[11px] text-cocoa/65">Record an order received on WhatsApp to auto-deduct stock.</p>
              </div>
              <button type="button" onClick={() => setShowQuickWA(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-cocoa">Customer Name *</label>
                <input
                  required
                  placeholder="e.g. Nimali Perera"
                  value={waForm.customerName}
                  onChange={(e) => setWaForm({ ...waForm, customerName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">WhatsApp Phone Number *</label>
                <input
                  required
                  placeholder="e.g. 077 123 4567"
                  value={waForm.customerPhone}
                  onChange={(e) => setWaForm({ ...waForm, customerPhone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none focus:border-brand"
                />
              </div>
            </div>
            <div>
              <label className="block font-bold text-cocoa">Delivery Street Address *</label>
              <input
                required
                placeholder="House No., Street Name, Lane"
                value={waForm.addressLine}
                onChange={(e) => setWaForm({ ...waForm, addressLine: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none focus:border-brand"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-cocoa">City / Town</label>
                <input
                  placeholder="e.g. Dehiwala"
                  value={waForm.city}
                  onChange={(e) => setWaForm({ ...waForm, city: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">District (Auto Shipping)</label>
                <select
                  value={waForm.district}
                  onChange={(e) => setWaForm({ ...waForm, district: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 font-semibold outline-none"
                >
                  {Object.keys(SRI_LANKA_DISTRICTS).map((d) => (
                    <option key={d} value={d}>{formatDistrictLabel(d)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block font-bold text-brand">Ordered EVLIA Product *</label>
              <select
                value={waForm.productId}
                onChange={(e) => setWaForm({ ...waForm, productId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 font-semibold outline-none"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({formatLkr(p.price)})
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block font-bold text-cocoa">Baby Size</label>
                <select
                  value={waForm.ageStage}
                  onChange={(e) => setWaForm({ ...waForm, ageStage: e.target.value as AgeStageKey })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-2.5 py-2.5 outline-none"
                >
                  <option value="0-3M">0-3M</option>
                  <option value="3-6M">3-6M</option>
                  <option value="6-12M">6-12M</option>
                  <option value="1-2Y">1-2Y</option>
                  <option value="2-3Y">2-3Y</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-cocoa">Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={waForm.quantity}
                  onChange={(e) => setWaForm({ ...waForm, quantity: Number(e.target.value) })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-cocoa">Payment</label>
                <select
                  value={waForm.paymentMethod}
                  onChange={(e) => setWaForm({ ...waForm, paymentMethod: e.target.value as PaymentMethod })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-2.5 py-2.5 outline-none"
                >
                  <option value="COD">Cash on Delivery</option>
                  <option value="PAYHERE">Bank / Card</option>
                  <option value="KOKO">Koko</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn-primary w-full py-3">
              Save Order &amp; Deduct Stock
            </button>
          </form>
        </div>
      )}

      {/* Modal 2: AI WhatsApp Order Extractor (English / Sinhala / Singlish) */}
      {showAIParse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-blush pb-3">
              <div>
                <h2 className="font-heading text-2xl font-bold text-brand">
                  AI WhatsApp Chat Extractor
                </h2>
                <p className="text-[11px] text-cocoa/65">
                  Paste any English, Sinhala, or Singlish customer chat — Gemini extracts a structured EVLIA order!
                </p>
              </div>
              <button type="button" onClick={() => setShowAIParse(false)}>
                <X size={18} />
              </button>
            </div>

            <textarea
              rows={3}
              value={rawChat}
              onChange={(e) => setRawChat(e.target.value)}
              className="w-full rounded-2xl border border-blush bg-cream p-3.5 text-sm outline-none focus:border-brand"
            />
            <button
              type="button"
              onClick={runAIParser}
              disabled={parsing}
              className="btn-primary w-full gap-1.5 py-2.5"
            >
              <Sparkles size={15} />
              {parsing ? "Extracting Order Fields..." : "Extract Order with AI"}
            </button>

            {parsedPreview && (
              <div className="space-y-3 rounded-2xl border border-sage bg-sage/15 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sage-dark">
                    Detected: {parsedPreview.detectedLanguage} ({parsedPreview.confidence}% confidence)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-cocoa">
                  <p><strong>Customer:</strong> {parsedPreview.customerName}</p>
                  <p><strong>Phone:</strong> {parsedPreview.customerPhone}</p>
                  <p><strong>Address:</strong> {parsedPreview.addressLine}</p>
                  <p><strong>District:</strong> {formatDistrictLabel(parsedPreview.district)}</p>
                  <p><strong>Item:</strong> {parsedPreview.items[0]?.title}</p>
                  <p><strong>Size / Payment:</strong> {parsedPreview.items[0]?.ageStage} · {parsedPreview.paymentMethod}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => saveParsedOrder(false)}
                    className="btn-secondary py-2 text-xs"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => saveParsedOrder(true)}
                    className="btn-primary py-2 text-xs"
                  >
                    Approve &amp; Deduct Stock
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal 3: Printable Shipping Label / Invoice */}
      {printOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl text-xs">
            <div className="flex items-center justify-between border-b border-blush pb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-header.png" alt="EVLIA" className="h-10 object-contain" />
              <button type="button" onClick={() => setPrintOrder(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 space-y-2 border-2 border-dashed border-cocoa/40 p-4">
              <p className="text-center font-heading text-xl font-bold text-brand">
                SHIPPING LABEL · {printOrder.orderNumber}
              </p>
              <p><strong>TO:</strong> {printOrder.customerName} ({printOrder.customerPhone})</p>
              <p>{printOrder.addressLine}, {printOrder.city}, {formatDistrictLabel(printOrder.district)}</p>
              <p><strong>COURIER:</strong> {printOrder.courierName || "Standard Islandwide"} · {printOrder.trackingNumber || "Waybill Pending"}</p>
              <p><strong>COD / PAYMENT:</strong> {printOrder.paymentMethod === "COD" ? `COLLECT ${formatLkr(printOrder.total)}` : "PREPAID"}</p>
              <div className="border-t border-cocoa/20 pt-2">
                {printOrder.items.map((it, i) => (
                  <p key={i}>• {it.title} ({it.ageStage}) × {it.quantity}</p>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary mt-4 w-full gap-2 py-2.5"
            >
              <Printer size={15} /> Print Label / Save PDF
            </button>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-brand">Loading Orders Hub...</div>}>
      <AdminOrdersInner />
    </Suspense>
  );
}
