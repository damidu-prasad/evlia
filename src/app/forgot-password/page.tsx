"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-[2rem] border border-blush bg-white p-8 shadow-soft text-center">
        <h1 className="font-heading text-3xl font-bold text-brand">Reset Password</h1>
        <p className="mt-2 text-xs text-cocoa/70">
          Enter your registered email or WhatsApp mobile number and we&apos;ll send a quick reset link.
        </p>

        {sent ? (
          <div className="mt-6 rounded-2xl bg-sage/20 p-5 text-xs text-sage-dark">
            <CheckCircle2 size={24} className="mx-auto mb-2" />
            Reset instructions sent to <strong>{contact}</strong>.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-6 space-y-3"
          >
            <input
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Email or WhatsApp number"
              className="w-full rounded-xl border border-blush bg-cream px-4 py-3 text-sm outline-none focus:border-brand"
            />
            <button type="submit" className="btn-primary w-full py-3">
              Send Reset Link
            </button>
          </form>
        )}

        <Link href="/login" className="mt-6 inline-block text-xs font-bold text-brand hover:underline">
          ← Back to Sign In
        </Link>
      </div>
    </div>
  );
}
