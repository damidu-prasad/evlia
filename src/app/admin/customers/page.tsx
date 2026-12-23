"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Star } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatLkr, whatsappLink } from "@/lib/site";

interface CustomerSummary {
  name: string;
  phone: string;
  email: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
  babyCount: number;
  whatsappOptIn: boolean;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerSummary[]>([]);

  useEffect(() => {
    fetch("/api/customers")
      .then((r) => r.json())
      .then((d) => setCustomers(d.customers || []))
      .catch(() => {});
  }, []);

  return (
    <AdminShell
      title="Customers & Repeat Parents"
      subtitle="Unified directory across Website Checkout and WhatsApp orders."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {customers.map((c) => (
          <div
            key={c.phone}
            className="flex items-center justify-between gap-4 rounded-3xl border border-blush/70 bg-white p-5 shadow-sm text-xs"
          >
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading text-2xl font-bold text-brand">{c.name}</h2>
                {c.ordersCount >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blush-soft px-2.5 py-0.5 text-[10px] font-bold text-brand">
                    <Star size={10} className="fill-brand" /> Repeat Parent
                  </span>
                )}
              </div>
              <p className="text-cocoa/75">
                {c.phone} · {c.email}
              </p>
              <p className="mt-1.5 text-cocoa">
                <strong>{c.ordersCount}</strong> orders · Lifetime Spend:{" "}
                <strong className="text-brand">{formatLkr(c.totalSpent)}</strong> · {c.babyCount}{" "}
                baby profile(s)
              </p>
            </div>

            <a
              href={whatsappLink(
                `Hi ${c.name}! Warm greetings from EVLIA Baby Boutique — thank you for being part of our EVLIA family!`,
                c.phone
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
              aria-label={`WhatsApp ${c.name}`}
            >
              <MessageCircle size={18} />
            </a>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
