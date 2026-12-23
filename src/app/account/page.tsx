"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  User,
  Baby,
  Package,
  Sparkles,
  Heart,
  MapPin,
  LogOut,
  Plus,
  Trash2,
  RotateCcw,
} from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { ProductCard } from "@/components/shop/ProductCard";
import {
  formatDistrictLabel,
  formatLkr,
  recommendAgeStageFromMeasurements,
  SRI_LANKA_DISTRICTS,
} from "@/lib/site";
import type { CustomRequest, GenderType, Order, Product } from "@/types";

type AccountTab = "profile" | "babies" | "orders" | "requests" | "wishlist" | "addresses";

function AccountInner() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as AccountTab) || "profile";
  const [tab, setTab] = useState<AccountTab>(initialTab);

  const {
    user,
    loginCustomer,
    logoutCustomer,
    updateCustomerProfile,
    addBabyProfile,
    removeBabyProfile,
    addSavedAddress,
    removeSavedAddress,
    wishlist,
    addToCart,
  } = useEvliaStore();

  const [orders, setOrders] = useState<Order[]>([]);
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [newBaby, setNewBaby] = useState({
    name: "",
    birthday: "2026-06-15",
    gender: "Unisex" as GenderType,
    heightCm: 68,
    weightKg: 7.9,
  });

  const [newAddr, setNewAddr] = useState({
    label: "Gift Recipient",
    recipientName: "",
    phone: "",
    addressLine: "",
    city: "",
    district: "Colombo",
  });

  useEffect(() => {
    Promise.all([
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/requests").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
    ])
      .then(([o, reqs, p]) => {
        setOrders(o.orders || []);
        setRequests(reqs.requests || []);
        setProducts(p.products || []);
      })
      .catch(() => {});
  }, []);

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <div className="rounded-[2rem] border border-blush bg-white p-8 shadow-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-24 w-24 object-contain" />
          <h1 className="mt-4 font-heading text-3xl font-bold text-brand">
            Your EVLIA Parent Account
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-cocoa/75">
            Sign in to save Baby Profiles (auto-highlights recommended sizes on every product!), track your orders, manage custom requests, and view your wishlist.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/login" className="btn-primary text-xs">
              Sign In / Phone OTP
            </Link>
            <button
              type="button"
              onClick={() =>
                loginCustomer({
                  id: "cust-1",
                  name: "Dilani Perera",
                  email: "dilani.perera@gmail.com",
                  phone: "0771234567",
                  whatsappOptIn: true,
                  babyProfiles: [
                    {
                      id: "baby-1",
                      name: "Aarya",
                      birthday: "2026-04-12",
                      gender: "Girl",
                      heightCm: 71,
                      weightKg: 8.6,
                    },
                  ],
                  addresses: [
                    {
                      id: "addr-1",
                      label: "Home (Colombo 07)",
                      recipientName: "Dilani Perera",
                      phone: "0771234567",
                      addressLine: "18/2 Barnes Place",
                      city: "Colombo 07",
                      district: "Colombo",
                      isDefault: true,
                    },
                  ],
                  createdAt: "2026-10-02T08:00:00.000Z",
                })
              }
              className="btn-secondary text-xs"
            >
              Try Demo Parent Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const wishedProducts = products.filter((p) => wishlist.includes(p.slug));

  function handleReorder(order: Order) {
    for (const item of order.items) {
      addToCart({
        productId: item.productId,
        slug: item.slug,
        sku: item.sku,
        title: item.title,
        ageStage: item.ageStage,
        colorName: item.colorName,
        colorHex: item.colorHex,
        price: item.price,
        image: item.image,
      }, item.quantity);
    }
  }

  const TABS: { id: AccountTab; label: string; icon: typeof User }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "babies", label: "My Baby Profiles", icon: Baby },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "requests", label: "My Requests", icon: Sparkles },
    { id: "wishlist", label: `Wishlist (${wishlist.length})`, icon: Heart },
    { id: "addresses", label: "Saved Addresses", icon: MapPin },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-blush/70 bg-white p-6 shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand/70">
            EVLIA Parent Dashboard
          </p>
          <h1 className="font-heading text-3xl font-bold text-brand">Hello, {user.name}</h1>
          <p className="text-xs text-cocoa/70">
            {user.email} · {user.phone}
          </p>
        </div>
        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-1.5 rounded-full border border-blush px-4 py-2 text-xs font-semibold text-cocoa hover:border-brand hover:text-brand"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      {/* Horizontal Scrollable Mobile-Friendly Tab Bar */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
              tab === id
                ? "bg-brand text-white shadow-soft"
                : "border border-blush bg-white text-cocoa hover:bg-blush-soft"
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tab === "profile" && (
          <div className="max-w-xl rounded-3xl border border-blush/70 bg-white p-6 shadow-sm space-y-4 text-xs">
            <h2 className="font-heading text-2xl font-bold text-brand">Profile &amp; Preferences</h2>
            <div>
              <label className="font-semibold">Full Name</label>
              <input
                value={user.name}
                onChange={(e) => updateCustomerProfile({ name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="font-semibold">Phone / WhatsApp</label>
                <input
                  value={user.phone}
                  onChange={(e) => updateCustomerProfile({ phone: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="font-semibold">Email</label>
                <input
                  value={user.email}
                  onChange={(e) => updateCustomerProfile({ email: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-blush bg-blush-soft/45 p-3.5">
              <span>
                <strong>WhatsApp Order &amp; Birthday Notifications</strong>
                <span className="block text-[11px] text-cocoa/70">
                  Receive live courier tracking &amp; special birthday discounts on WhatsApp.
                </span>
              </span>
              <input
                type="checkbox"
                checked={user.whatsappOptIn}
                onChange={(e) => updateCustomerProfile({ whatsappOptIn: e.target.checked })}
                className="h-4 w-4 accent-brand"
              />
            </label>
          </div>
        )}

        {tab === "babies" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-brand">Saved Baby Profiles</h2>
              <p className="text-xs text-cocoa/70">
                When you browse any EVLIA product, we automatically highlight the ideal size for your baby!
              </p>
              {user.babyProfiles.map((b) => {
                const rec = recommendAgeStageFromMeasurements(6, b.weightKg, b.heightCm);
                return (
                  <div
                    key={b.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-blush bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-heading text-2xl font-bold text-brand">{b.name}</h3>
                        <span className="badge-trust">Best Fit: {rec.recommended}</span>
                      </div>
                      <p className="mt-1 text-xs text-cocoa/75">
                        Birthday: {b.birthday} · {b.gender} · {b.heightCm} cm · {b.weightKg} kg
                      </p>
                      <p className="mt-2 text-xs text-sage-dark font-medium">
                        Birthday gift alert active! Recommended wear window: {rec.wearMonths}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeBabyProfile(b.id)}
                      className="text-cocoa/40 hover:text-brand"
                      aria-label="Delete baby profile"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newBaby.name.trim()) return;
                addBabyProfile({ ...newBaby, id: `baby-${Date.now()}` });
                setNewBaby({ name: "", birthday: "2026-06-15", gender: "Unisex", heightCm: 68, weightKg: 7.9 });
              }}
              className="space-y-3 rounded-3xl border border-blush bg-white p-6 shadow-sm text-xs lg:col-span-5"
            >
              <h3 className="font-heading text-2xl font-bold text-brand">Add a Baby Profile</h3>
              <input
                required
                value={newBaby.name}
                onChange={(e) => setNewBaby({ ...newBaby, name: e.target.value })}
                placeholder="Baby's Name"
                className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
              />
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold">Birthday</label>
                  <input
                    type="date"
                    value={newBaby.birthday}
                    onChange={(e) => setNewBaby({ ...newBaby, birthday: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold">Gender</label>
                  <select
                    value={newBaby.gender}
                    onChange={(e) => setNewBaby({ ...newBaby, gender: e.target.value as GenderType })}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 outline-none"
                  >
                    <option value="Unisex">Unisex</option>
                    <option value="Girl">Girl</option>
                    <option value="Boy">Boy</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold">Height (cm)</label>
                  <input
                    type="number"
                    value={newBaby.heightCm}
                    onChange={(e) => setNewBaby({ ...newBaby, heightCm: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newBaby.weightKg}
                    onChange={(e) => setNewBaby({ ...newBaby, weightKg: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-blush bg-cream px-3 py-2 outline-none"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full gap-1.5 py-2.5">
                <Plus size={14} /> Save Baby Profile
              </button>
            </form>
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-brand">My Orders &amp; Invoices</h2>
            {orders.slice(0, 6).map((ord) => (
              <div
                key={ord.id}
                className="rounded-2xl border border-blush bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blush/50 pb-3">
                  <div>
                    <p className="font-heading text-xl font-bold text-brand">{ord.orderNumber}</p>
                    <p className="text-[11px] text-cocoa/60">
                      {ord.createdAt.slice(0, 10)} · {ord.paymentMethod} · {ord.channel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-blush-soft px-3 py-1 text-xs font-bold text-brand">
                      {ord.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleReorder(ord)}
                      className="inline-flex items-center gap-1 rounded-full border border-brand px-3 py-1 text-xs font-semibold text-brand hover:bg-blush-soft"
                    >
                      <RotateCcw size={12} /> Reorder
                    </button>
                    <Link
                      href={`/order-success/${ord.orderNumber}`}
                      className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-cocoa hover:text-brand"
                    >
                      Invoice
                    </Link>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="text-cocoa/80">
                    {ord.items.map((it) => `${it.title} (${it.ageStage}) ×${it.quantity}`).join(", ")}
                  </div>
                  <span className="font-bold text-brand">{formatLkr(ord.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "requests" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-brand">My Custom Requests</h2>
              <Link href="/request" className="btn-primary text-xs">
                + New Custom Request
              </Link>
            </div>
            {requests.map((r) => (
              <div key={r.id} className="rounded-2xl border border-blush bg-white p-5 shadow-sm text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-brand">
                      {r.requestNumber} · {r.requestType}
                    </p>
                    <p className="text-cocoa/75">
                      {r.itemSkuOrType} · Size {r.babyAgeSize} · Qty {r.quantity}
                    </p>
                  </div>
                  <span className="rounded-full bg-sage/25 px-3 py-1 font-bold text-sage-dark">
                    {r.status}
                  </span>
                </div>
                {r.quotedPrice && (
                  <p className="mt-2 font-bold text-brand">
                    Studio Quote: {formatLkr(r.quotedPrice)}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "wishlist" && (
          <div>
            <h2 className="font-heading text-2xl font-bold text-brand">Saved Wishlist</h2>
            {wishedProducts.length === 0 ? (
              <p className="mt-3 text-xs text-cocoa/70">
                Tap the heart icon on any EVLIA outfit to save it here!
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {wishedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "addresses" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-brand">Saved Addresses</h2>
              {user.addresses.map((a) => (
                <div
                  key={a.id}
                  className="flex items-start justify-between rounded-2xl border border-blush bg-white p-4 text-xs shadow-sm"
                >
                  <div>
                    <p className="font-bold text-brand">{a.label}</p>
                    <p className="mt-1 text-cocoa">
                      {a.recipientName} ({a.phone})
                    </p>
                    <p className="text-cocoa/75">
                      {a.addressLine}, {a.city}, {formatDistrictLabel(a.district)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSavedAddress(a.id)}
                    className="text-cocoa/40 hover:text-brand"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newAddr.addressLine.trim()) return;
                addSavedAddress({ ...newAddr, id: `addr-${Date.now()}` });
                setNewAddr({
                  label: "Gift Recipient",
                  recipientName: "",
                  phone: "",
                  addressLine: "",
                  city: "",
                  district: "Colombo",
                });
              }}
              className="space-y-3 rounded-3xl border border-blush bg-white p-6 text-xs shadow-sm lg:col-span-5"
            >
              <h3 className="font-heading text-2xl font-bold text-brand">Add New Address</h3>
              <input
                required
                value={newAddr.label}
                onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                placeholder="Label (Home / Gift Recipient)"
                className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
              <input
                required
                value={newAddr.recipientName}
                onChange={(e) => setNewAddr({ ...newAddr, recipientName: e.target.value })}
                placeholder="Recipient Name"
                className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
              <input
                required
                value={newAddr.phone}
                onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                placeholder="Phone Number"
                className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
              <input
                required
                value={newAddr.addressLine}
                onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                placeholder="Street Address"
                className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 outline-none"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  placeholder="City"
                  className="rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none"
                />
                <select
                  value={newAddr.district}
                  onChange={(e) => setNewAddr({ ...newAddr, district: e.target.value })}
                  className="rounded-xl border border-blush bg-cream px-3 py-2.5 outline-none"
                >
                  {Object.keys(SRI_LANKA_DISTRICTS).map((d) => (
                    <option key={d} value={d}>
                      {formatDistrictLabel(d)}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary w-full py-2.5">
                Save Address
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-brand">Loading account...</div>}>
      <AccountInner />
    </Suspense>
  );
}
