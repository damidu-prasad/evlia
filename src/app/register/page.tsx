"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEvliaStore } from "@/store/useEvliaStore";

export default function RegisterPage() {
  const router = useRouter();
  const loginCustomer = useEvliaStore((s) => s.loginCustomer);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    loginCustomer({
      id: `cust-${Date.now()}`,
      name: name || "New EVLIA Parent",
      email,
      phone,
      whatsappOptIn,
      babyProfiles: [],
      addresses: [],
      createdAt: new Date().toISOString(),
    });
    router.push("/account");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-[2rem] border border-blush bg-white p-6 shadow-soft md:p-8">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-20 w-20 object-contain" />
          <h1 className="mt-3 font-heading text-3xl font-bold text-brand">Join EVLIA Family</h1>
          <p className="mt-1 text-xs text-cocoa/70">
            Save baby profiles for automatic size highlighting &amp; birthday gift offers.
          </p>
        </div>

        <form onSubmit={handleRegister} className="mt-6 space-y-3.5 text-xs">
          <div>
            <label className="font-semibold text-cocoa">Full Name *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Nethmi Silva"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="font-semibold text-cocoa">WhatsApp / Mobile Number *</label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="077 123 4567"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="font-semibold text-cocoa">Email Address *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@example.com"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="font-semibold text-cocoa">Password *</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-cocoa/80">
            <input
              type="checkbox"
              checked={whatsappOptIn}
              onChange={(e) => setWhatsappOptIn(e.target.checked)}
              className="h-4 w-4 accent-brand"
            />
            Send order updates &amp; baby birthday offers via WhatsApp
          </label>
          <button type="submit" className="btn-primary w-full py-3">
            Create EVLIA Account
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-cocoa/70">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-brand hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
