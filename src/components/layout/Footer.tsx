"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Instagram, Facebook, MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [joined, setJoined] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="mt-16 border-t border-blush/70 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-header.png" alt="EVLIA" className="h-14 w-auto object-contain" />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-cocoa/75">
              Gentle, 100% baby-safe organic clothing & heirloom gift boxes designed for Sri Lanka&apos;s warm climate. Real baby fit-on previews & islandwide courier delivery.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft text-brand hover:bg-blush"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft text-brand hover:bg-blush"
              >
                <Facebook size={16} />
              </a>
              <a
                href={whatsappLink("Hi EVLIA! Please share your latest baby collection.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft text-brand hover:bg-blush"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Shop & Studio */}
          <div>
            <h3 className="font-heading text-xl font-bold text-brand">Shop & Studio</h3>
            <ul className="mt-3 space-y-2 text-xs text-cocoa/80">
              <li><Link href="/shop" className="hover:text-brand">All Collections</Link></li>
              <li><Link href="/collections/rompers" className="hover:text-brand">Organic Rompers</Link></li>
              <li><Link href="/collections/frocks" className="hover:text-brand">Linen & Smocked Frocks</Link></li>
              <li><Link href="/collections/gift-boxes" className="hover:text-brand">Heirloom Gift Boxes</Link></li>
              <li><Link href="/ai-studio" className="hover:text-brand">AI Size Advisor & Gift Builder</Link></li>
              <li><Link href="/request" className="hover:text-brand">Request Custom Order / Size</Link></li>
            </ul>
          </div>

          {/* Parent Help & Legal */}
          <div>
            <h3 className="font-heading text-xl font-bold text-brand">Help & Policies</h3>
            <ul className="mt-3 space-y-2 text-xs text-cocoa/80">
              <li><Link href="/track-order" className="hover:text-brand">Track Your Order</Link></li>
              <li><Link href="/size-guide" className="hover:text-brand">Size & Fabric Care Guide</Link></li>
              <li><Link href="/about" className="hover:text-brand">About EVLIA</Link></li>
              <li><Link href="/faq" className="hover:text-brand">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-brand">Contact Studio</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-brand">Shipping, Returns & Size Exchange</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-brand">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Newsletter / WhatsApp VIP Club */}
          <div>
            <h3 className="font-heading text-xl font-bold text-brand">EVLIA Parents Club</h3>
            <p className="mt-3 text-xs text-cocoa/75">
              Get early access to organic restocks, baby birthday gifts, and WhatsApp-only deals.
            </p>
            {joined ? (
              <div className="mt-3 flex items-center gap-2 rounded-2xl bg-sage/25 px-3.5 py-2.5 text-xs font-medium text-sage-dark">
                <Check size={15} />
                Welcome to EVLIA! Use code <strong>EVLIA10</strong> for 10% off.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (phoneOrEmail.trim()) setJoined(true);
                }}
                className="mt-3 flex flex-col gap-2"
              >
                <input
                  required
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="WhatsApp number or email"
                  className="rounded-full border border-blush bg-cream px-4 py-2.5 text-xs outline-none focus:border-brand"
                />
                <button type="submit" className="btn-primary py-2.5 text-xs">
                  Join & Get 10% Off
                </button>
              </form>
            )}

            {/* Sri Lanka Payment Methods Badges */}
            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cocoa/50">
                Trusted Sri Lanka Payments
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-bold">
                {["PayHere", "Visa / Master", "Koko 3×", "Mintpay", "Cash on Delivery"].map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-blush/80 bg-cream px-2 py-1 text-cocoa/80"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-blush/50 pt-6 text-xs text-cocoa/60 sm:flex-row">
          <p>© {new Date().getFullYear()} EVLIA Baby Boutique Sri Lanka. All rights reserved.</p>
          <span>{SITE.address}</span>
        </div>
      </div>
    </footer>
  );
}
