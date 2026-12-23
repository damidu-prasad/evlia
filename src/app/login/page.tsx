"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Smartphone, Mail, Chrome, ArrowRight, CheckCircle2 } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";

export default function LoginPage() {
  const router = useRouter();
  const loginCustomer = useEvliaStore((s) => s.loginCustomer);
  const [mode, setMode] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("dilani.perera@gmail.com");
  const [password, setPassword] = useState("evlia2026");
  const [phone, setPhone] = useState("0771234567");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");

  function completeDemoLogin(name: string, emailVal: string, phoneVal: string) {
    loginCustomer({
      id: "cust-1",
      name,
      email: emailVal,
      phone: phoneVal,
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
          recipientName: name,
          phone: phoneVal,
          addressLine: "18/2 Barnes Place",
          city: "Colombo 07",
          district: "Colombo",
          isDefault: true,
        },
      ],
      createdAt: "2026-10-02T08:00:00.000Z",
    });
    router.push("/account");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-[2rem] border border-blush bg-white p-6 shadow-soft md:p-8">
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-20 w-20 object-contain" />
          <h1 className="mt-3 font-heading text-3xl font-bold text-brand">Welcome Back</h1>
          <p className="mt-1 text-xs text-cocoa/70">
            Access your saved Baby Profiles, Wishlist, and Order History.
          </p>
        </div>

        {/* Mode toggle: Email vs Phone OTP */}
        <div className="mt-5 grid grid-cols-2 rounded-full border border-blush bg-cream p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode("email")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 ${
              mode === "email" ? "bg-brand text-white" : "text-cocoa"
            }`}
          >
            <Mail size={14} /> Email
          </button>
          <button
            type="button"
            onClick={() => setMode("otp")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2 ${
              mode === "otp" ? "bg-brand text-white" : "text-cocoa"
            }`}
          >
            <Smartphone size={14} /> Phone OTP
          </button>
        </div>

        {mode === "email" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              completeDemoLogin("Dilani Perera", email, "0771234567");
            }}
            className="mt-5 space-y-3.5 text-xs"
          >
            <div>
              <label className="font-semibold text-cocoa">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <div className="flex justify-between">
                <label className="font-semibold text-cocoa">Password</label>
                <Link href="/forgot-password" className="text-brand hover:underline">
                  Forgot?
                </Link>
              </div>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <button type="submit" className="btn-primary w-full py-3">
              Sign In
            </button>
          </form>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!otpSent) {
                setOtpSent(true);
              } else {
                completeDemoLogin("Dilani Perera", "dilani.perera@gmail.com", phone);
              }
            }}
            className="mt-5 space-y-3.5 text-xs"
          >
            <div>
              <label className="font-semibold text-cocoa">Sri Lanka Mobile Number</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="077 123 4567"
                className="mt-1 w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            {otpSent && (
              <div>
                <p className="mb-1.5 flex items-center gap-1 text-sage-dark font-semibold">
                  <CheckCircle2 size={13} /> Demo OTP sent via SMS / WhatsApp (enter any 4 digits, e.g. 1234)
                </p>
                <input
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Enter 4-digit OTP"
                  className="w-full rounded-xl border border-blush bg-cream px-3.5 py-2.5 text-center text-base font-bold tracking-widest outline-none focus:border-brand"
                />
              </div>
            )}
            <button type="submit" className="btn-primary w-full py-3">
              {otpSent ? "Verify OTP & Sign In" : "Send WhatsApp / SMS OTP"}
            </button>
          </form>
        )}

        <div className="my-5 flex items-center gap-3 text-[11px] text-cocoa/50">
          <div className="h-px flex-1 bg-blush/60" />
          <span>or continue with</span>
          <div className="h-px flex-1 bg-blush/60" />
        </div>

        <button
          type="button"
          onClick={() => completeDemoLogin("Dilani Perera", "dilani.perera@gmail.com", "0771234567")}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-blush bg-cream py-2.5 text-xs font-semibold text-cocoa hover:bg-blush-soft"
        >
          <Chrome size={16} className="text-brand" />
          Continue with Google
        </button>

        <div className="mt-6 space-y-2 border-t border-blush/50 pt-4 text-center text-xs text-cocoa/70">
          <p>
            New parent at EVLIA?{" "}
            <Link href="/register" className="font-bold text-brand hover:underline">
              Create an Account
            </Link>
          </p>
          <Link
            href="/checkout"
            className="inline-flex items-center gap-1 font-semibold text-sage-dark hover:underline"
          >
            Continue as Guest to Checkout <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
