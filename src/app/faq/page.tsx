"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const FAQS = [
  {
    q: "How fast is islandwide delivery across Sri Lanka?",
    a: "Colombo & immediate suburbs receive Same-Day Express (orders before 2 PM) or Next-Day courier. Outstation districts (Kandy, Galle, Jaffna, Kurunegala, etc.) arrive in 1–3 working days via Domex, Koombiyo, or PromptXP. Orders over Rs. 7,500 qualify for FREE islandwide delivery.",
  },
  {
    q: "Can I pay via Cash on Delivery, PayHere, Koko, or Mintpay?",
    a: "Yes! We accept Cash on Delivery (COD) nationwide, Visa/MasterCard/Genie/FriMi via PayHere Sri Lanka, and 3 interest-free monthly installments via Koko and Mintpay.",
  },
  {
    q: "What if the size doesn't fit my baby?",
    a: "We offer a 7-day hassle-free size exchange for unworn, unwashed items with original tags. Simply message us on WhatsApp with your Order ID and we'll arrange an easy courier swap.",
  },
  {
    q: "Can I order via WhatsApp instead of checking out online?",
    a: "Absolutely! Every product has a pre-filled 'Order via WhatsApp' button. You can also message us in English, Sinhala, or Singlish — our unified system keeps your order tracked seamlessly.",
  },
  {
    q: "Are EVLIA fabrics safe for newborns and eczema-prone skin?",
    a: "Yes. We use 100% GOTS-certified organic cotton muslin and baby linen, AZO-free dyes, nickel-free snaps, and tagless printed care labels designed specifically for sensitive newborn skin.",
  },
  {
    q: "Can I request an out-of-stock size or custom baby name embroidery?",
    a: "Yes! Use our dedicated 'Request an Item / Custom Order' page to request restocks, alternate natural shades, sibling matching sets, or personalized embroidery.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand/75">
          Parent Support
        </p>
        <h1 className="mt-1 font-heading text-4xl font-bold text-brand">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-8 divide-y divide-blush/60 rounded-3xl border border-blush bg-white shadow-sm">
        {FAQS.map((item, i) => {
          const open = openIdx === i;
          return (
            <div key={i} className="px-6">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? -1 : i)}
                className="flex w-full items-center justify-between py-5 text-left text-sm font-bold text-brand"
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={17}
                  className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && <p className="pb-5 text-xs leading-relaxed text-cocoa/80">{item.a}</p>}
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl bg-blush-soft/65 p-6 text-center">
        <p className="font-heading text-2xl font-bold text-brand">Still have a question?</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappLink("Hi EVLIA! I have a question about an outfit.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white"
          >
            <MessageCircle size={15} /> Chat on WhatsApp
          </a>
          <Link href="/contact" className="btn-secondary text-xs">
            Contact Colombo Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
