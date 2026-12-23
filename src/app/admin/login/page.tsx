"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";

export default function AdminLoginPage() {
  const router = useRouter();
  const setAdminAuthenticated = useEvliaStore((s) => s.setAdminAuthenticated);
  const [email, setEmail] = useState("owner@evlia.lk");
  const [pin, setPin] = useState("2026");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (pin.trim().length < 4) {
      setError("Please enter your 4-digit Owner 2FA PIN (demo PIN: 2026).");
      return;
    }
    setAdminAuthenticated(true);
    router.push("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md rounded-[2rem] border border-blush bg-white p-8 shadow-soft">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-24 w-24 object-contain" />
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-blush-soft px-3 py-1 text-[11px] font-bold text-brand">
            <ShieldCheck size={13} /> Owner PWA · Role-Based 2FA
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-brand">EVLIA Owner Login</h1>
          <p className="mt-1 text-xs text-cocoa/70">
            Manage Website Orders, WhatsApp Orders, AI Drafts &amp; Stock from your phone.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4 text-xs">
          <div>
            <label className="font-semibold text-cocoa">Owner Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-blush bg-cream px-4 py-3 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="font-semibold text-cocoa">Owner 2FA PIN</label>
            <div className="relative mt-1">
              <Lock size={15} className="absolute left-3.5 top-3.5 text-brand/60" />
              <input
                required
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="4-digit PIN"
                className="w-full rounded-xl border border-blush bg-cream py-3 pl-10 pr-4 text-sm font-bold tracking-widest outline-none focus:border-brand"
              />
            </div>
            <p className="mt-1.5 text-[11px] text-sage-dark font-medium">
              Demo credentials pre-filled (PIN: <code>2026</code>) — tap Sign In to open Admin PWA.
            </p>
          </div>
          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
          <button type="submit" className="btn-primary w-full py-3.5">
            Sign In to Owner Admin
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link href="/" className="text-xs font-semibold text-brand hover:underline">
            ← Return to Public Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
