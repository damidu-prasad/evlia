"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatLkr, whatsappLink } from "@/lib/site";
import type { CustomRequest, CustomRequestStatus } from "@/types";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [quoteInputs, setQuoteInputs] = useState<Record<string, string>>({});

  async function load() {
    const res = await fetch("/api/requests");
    const data = await res.json();
    setRequests(data.requests || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateRequest(id: string, status: CustomRequestStatus, quotedPrice?: number) {
    const res = await fetch("/api/requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, quotedPrice }),
    });
    const data = await res.json();
    if (data.request) {
      setRequests((prev) => prev.map((r) => (r.id === id ? data.request : r)));
    }
  }

  return (
    <AdminShell
      title="Customer Requests & Restocks"
      subtitle="Out-of-stock sizes, custom shades, embroidery, and bespoke gift hampers — send 1-tap WhatsApp quotes."
    >
      <div className="space-y-4">
        {requests.map((r) => {
          const draftQuote = quoteInputs[r.id] ?? String(r.quotedPrice || 5500);
          const quoteMsg = `Hi ${r.name}! Thank you for your EVLIA custom request (${r.requestNumber}) for ${r.itemSkuOrType} (Size ${r.babyAgeSize}, Qty ${r.quantity}). We can craft this for ${formatLkr(Number(draftQuote || 0))} with 3–5 days studio turnaround. Reply YES to confirm!`;

          return (
            <div
              key={r.id}
              className="rounded-3xl border border-blush/70 bg-white p-5 shadow-sm text-xs space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-blush/50 pb-3">
                <div>
                  <span className="font-bold text-brand">
                    {r.requestNumber} · {r.requestType}
                  </span>
                  <h2 className="mt-0.5 font-heading text-2xl font-bold text-cocoa">
                    {r.name} ({r.whatsappNumber})
                  </h2>
                </div>
                <span className="rounded-full bg-blush-soft px-3 py-1 font-bold text-brand">
                  {r.status}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-3 text-cocoa/85">
                <p><strong>Item / SKU:</strong> {r.itemSkuOrType}</p>
                <p><strong>Age / Qty:</strong> {r.babyAgeSize} × {r.quantity}</p>
                <p><strong>Budget / Colors:</strong> {r.budgetRange} ({r.preferredColors})</p>
              </div>

              {r.notes && (
                <p className="rounded-2xl bg-cream p-3 italic text-cocoa/80">&ldquo;{r.notes}&rdquo;</p>
              )}

              {r.referencePhoto && (
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.referencePhoto}
                    alt="Customer reference"
                    className="h-24 w-24 rounded-xl border border-blush object-cover"
                  />
                </div>
              )}

              {/* Quote & Status Controls */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <input
                  type="number"
                  value={draftQuote}
                  onChange={(e) => setQuoteInputs({ ...quoteInputs, [r.id]: e.target.value })}
                  placeholder="Quote LKR"
                  className="w-32 rounded-xl border border-blush bg-cream px-3 py-2 font-bold outline-none focus:border-brand"
                />
                <button
                  type="button"
                  onClick={() => updateRequest(r.id, "QUOTE_SENT", Number(draftQuote))}
                  className="rounded-full border border-brand px-4 py-2 font-semibold text-brand hover:bg-blush-soft"
                >
                  Save Quote
                </button>
                <button
                  type="button"
                  onClick={() => updateRequest(r.id, "APPROVED", Number(draftQuote))}
                  className="rounded-full bg-sage/30 px-4 py-2 font-bold text-sage-dark hover:bg-sage/45"
                >
                  Mark Approved
                </button>
                <a
                  href={whatsappLink(quoteMsg, r.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => updateRequest(r.id, "QUOTE_SENT", Number(draftQuote))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 font-bold text-white"
                >
                  <MessageCircle size={14} /> Send WhatsApp Quote
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}
