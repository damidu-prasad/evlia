"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
          We&apos;re Here to Help
        </p>
        <h1 className="mt-1 font-heading text-4xl font-bold text-brand">Contact EVLIA Studio</h1>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="space-y-4 rounded-3xl border border-blush bg-white p-6 shadow-sm md:col-span-5">
          <h2 className="font-heading text-2xl font-bold text-brand">Colombo Boutique Details</h2>
          <div className="space-y-3 text-xs text-cocoa/85">
            <p className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand" />
              <span>{SITE.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-brand" />
              <span>{SITE.phoneDisplay} (Call &amp; WhatsApp)</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-brand" />
              <span>{SITE.email}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock size={16} className="shrink-0 text-brand" />
              <span>{SITE.hours}</span>
            </p>
          </div>

          <a
            href={whatsappLink("Hi EVLIA Studio! I'd love to get in touch.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-bold text-white"
          >
            <MessageCircle size={16} /> Message on WhatsApp Now
          </a>
        </div>

        <div className="rounded-3xl border border-blush bg-white p-6 shadow-sm md:col-span-7">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 size={34} className="text-sage-dark" />
              <h2 className="mt-3 font-heading text-3xl font-bold text-brand">Message Sent!</h2>
              <p className="mt-1 text-xs text-cocoa/75">
                Thank you for reaching out — our EVLIA parent care team will reply shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4 text-xs"
            >
              <h2 className="font-heading text-2xl font-bold text-brand">Send Us a Note</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  placeholder="Your Name"
                  className="rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
                />
                <input
                  required
                  placeholder="Phone / WhatsApp"
                  className="rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address (Optional)"
                className="w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
              />
              <textarea
                required
                rows={4}
                placeholder="How can we help with sizing, gifting, or an order?"
                className="w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand"
              />
              <button type="submit" className="btn-primary w-full py-3">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
