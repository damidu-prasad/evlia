"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  ShoppingBag,
  AlertTriangle,
  MessageSquareText,
  Sparkles,
  ArrowRight,
  Package,
  Users,
  Palette,
  FolderPlus,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatLkr } from "@/lib/site";
import type { CustomRequest, Order, Product } from "@/types";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [requests, setRequests] = useState<CustomRequest[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/requests").then((r) => r.json()),
    ])
      .then(([o, p, reqs]) => {
        setOrders(o.orders || []);
        setProducts(p.products || []);
        setRequests(reqs.requests || []);
      })
      .catch(() => {});
  }, []);

  const totalRevenue = orders
    .filter((o) => o.status !== "CANCELLED" && o.status !== "DRAFT")
    .reduce((sum, o) => sum + o.total, 0);

  const pendingOrders = orders.filter((o) =>
    ["NEW", "CONFIRMED", "PACKING"].includes(o.status)
  );
  const aiDraftOrders = orders.filter((o) => o.status === "DRAFT");
  const pendingRequests = requests.filter((r) => r.status === "PENDING");

  const lowStockVariants = products.flatMap((p) =>
    p.variants
      .filter((v) => v.stock <= 2)
      .map((v) => ({ productTitle: p.title, sku: p.sku, ...v }))
  );

  return (
    <AdminShell
      title="Owner Dashboard"
      subtitle="Unified real-time snapshot of EVLIA Website Orders, WhatsApp Orders, Inventory & Custom Requests."
    >
      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-3xl border border-blush/70 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-brand">
            <span className="text-xs font-semibold">Active Sales</span>
            <TrendingUp size={18} />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-brand">
            {formatLkr(totalRevenue)}
          </p>
          <p className="mt-1 text-[11px] text-sage-dark font-semibold">
            {orders.length} unified Web + WhatsApp orders
          </p>
        </div>

        <Link
          href="/admin/orders"
          className="rounded-3xl border border-blush/70 bg-white p-5 shadow-sm transition-all hover:border-brand"
        >
          <div className="flex items-center justify-between text-brand">
            <span className="text-xs font-semibold">Pending Orders</span>
            <ShoppingBag size={18} />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-brand">
            {pendingOrders.length}
          </p>
          <p className="mt-1 text-[11px] text-cocoa/65">Tap to pack &amp; assign courier →</p>
        </Link>

        <Link
          href="/admin/orders?filter=DRAFT"
          className="rounded-3xl border border-brand/40 bg-blush-soft/60 p-5 shadow-sm transition-all hover:bg-blush-soft"
        >
          <div className="flex items-center justify-between text-brand">
            <span className="text-xs font-semibold">AI WhatsApp Drafts</span>
            <MessageSquareText size={18} />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-brand">
            {aiDraftOrders.length}
          </p>
          <p className="mt-1 text-[11px] font-semibold text-brand">Waiting 1-tap approval →</p>
        </Link>

        <Link
          href="/admin/inventory"
          className="rounded-3xl border border-blush/70 bg-white p-5 shadow-sm transition-all hover:border-brand"
        >
          <div className="flex items-center justify-between text-brand">
            <span className="text-xs font-semibold">Low-Stock Alerts</span>
            <AlertTriangle size={18} />
          </div>
          <p className="mt-2 font-heading text-3xl font-bold text-brand">
            {lowStockVariants.length}
          </p>
          <p className="mt-1 text-[11px] text-cocoa/65">Sizes with ≤ 2 units left →</p>
        </Link>
      </div>

      {/* Quick Owner Phone Actions */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { href: "/admin/appearance", label: "Change UI & Season Theme", icon: Palette },
          { href: "/admin/categories", label: "+ Add / Edit Categories", icon: FolderPlus },
          { href: "/admin/products", label: "+ Add New Product", icon: Package },
          { href: "/admin/orders?action=quick-wa", label: "+ Quick WhatsApp Order", icon: MessageSquareText },
        ].map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-2.5 rounded-2xl border border-blush bg-white px-4 py-3.5 text-xs font-bold text-brand shadow-sm transition-all hover:bg-brand hover:text-white"
          >
            <Icon size={16} className="shrink-0" />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      {/* Two Columns: Recent Unified Orders + Pending Custom Requests & Low Stock */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold text-brand">Recent Unified Orders</h2>
            <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline">
              Open Orders Hub <ArrowRight size={13} />
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {orders.slice(0, 5).map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-blush/50 bg-cream p-3.5 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand">{o.orderNumber}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-cocoa">
                      {o.channel.replace(/_/g, " ")}
                    </span>
                  </div>
                  <p className="mt-0.5 text-cocoa/75">
                    {o.customerName} · {o.district} · {o.items.length} item(s)
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-cocoa">{formatLkr(o.total)}</p>
                  <span className="inline-block rounded-full bg-blush-soft px-2.5 py-0.5 text-[10px] font-bold text-brand">
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          {/* Custom Requests */}
          <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-brand">
                Custom Requests ({pendingRequests.length} New)
              </h2>
              <Link href="/admin/requests" className="text-xs font-bold text-brand hover:underline">
                View All
              </Link>
            </div>
            <div className="mt-3 space-y-2.5">
              {requests.slice(0, 3).map((r) => (
                <div key={r.id} className="rounded-2xl bg-blush-soft/45 p-3 text-xs">
                  <p className="font-bold text-brand">
                    {r.name} · {r.babyAgeSize}
                  </p>
                  <p className="text-cocoa/75">{r.itemSkuOrType}</p>
                  <span className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-sage-dark">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Snapshot */}
          <div className="rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-brand">Low-Stock Sizes</h2>
              <Link href="/admin/inventory" className="text-xs font-bold text-brand hover:underline">
                Adjust Stock
              </Link>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              {lowStockVariants.slice(0, 4).map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-xl bg-cream px-3 py-2"
                >
                  <span className="truncate font-medium text-cocoa">
                    {v.productTitle} ({v.ageStage})
                  </span>
                  <span className="shrink-0 rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold text-red-700">
                    {v.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/admin/customers"
            className="flex items-center justify-between rounded-2xl border border-blush bg-white px-5 py-3.5 text-xs font-bold text-brand hover:bg-blush-soft"
          >
            <span className="flex items-center gap-2">
              <Users size={15} /> View Repeat Customers Directory
            </span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
