"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, User, ShoppingBag, Sparkles } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";
import { AGE_STAGES } from "@/lib/site";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/ai-studio", label: "AI Studio" },
  { href: "/collections/gift-boxes", label: "Gift Boxes" },
  { href: "/request", label: "Request Item" },
  { href: "/track-order", label: "Track Order" },
];

export function Navbar() {
  const pathname = usePathname();
  const cart = useEvliaStore((s) => s.cart);
  const wishlist = useEvliaStore((s) => s.wishlist);
  const user = useEvliaStore((s) => s.user);
  const openCart = useEvliaStore((s) => s.openCart);
  const openSearch = useEvliaStore((s) => s.openSearch);

  if (pathname?.startsWith("/admin")) return null;

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-blush/60 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Left: Real EVLIA Transparent Logo */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90" aria-label="EVLIA Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-header.png" alt="EVLIA" className="h-12 w-auto object-contain" />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link
            href="/shop"
            className={`transition-colors hover:text-brand ${pathname === "/shop" ? "text-brand font-semibold" : "text-cocoa"}`}
          >
            Shop
          </Link>

          {/* Age Groups Dropdown */}
          <div className="group relative">
            <Link
              href="/shop?view=age"
              className="flex items-center gap-1 py-2 text-cocoa transition-colors hover:text-brand"
            >
              Age Groups
            </Link>
            <div className="pointer-events-none absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
              <div className="rounded-2xl border border-blush/70 bg-white p-3 shadow-soft">
                <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-brand/70">
                  Shop by Baby Stage
                </p>
                {AGE_STAGES.map((stage) => (
                  <Link
                    key={stage.key}
                    href={`/shop?age=${stage.key}`}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-blush-soft/60"
                  >
                    <span className="font-semibold text-brand">{stage.label}</span>
                    <span className="text-xs text-cocoa/70">{stage.note}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {NAV_LINKS.slice(1).map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`inline-flex items-center gap-1 transition-colors hover:text-brand ${
                  active ? "font-semibold text-brand" : "text-cocoa"
                }`}
              >
                {l.href === "/ai-studio" && <Sparkles size={14} className="text-brand" />}
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 text-brand">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Open smart search"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-blush-soft"
          >
            <Search size={19} />
          </button>

          <Link
            href="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-blush-soft sm:flex"
          >
            <Heart size={19} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blush px-1 text-[10px] font-bold text-brand">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href={user ? "/account" : "/login"}
            aria-label="Account"
            className="hidden h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold transition-colors hover:bg-blush-soft sm:flex"
          >
            <User size={19} />
            {user && <span className="max-w-[70px] truncate">{user.name.split(" ")[0]}</span>}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping bag"
            className="relative flex h-10 items-center gap-1.5 rounded-full bg-blush-soft/90 px-3.5 text-sm font-semibold text-brand transition-colors hover:bg-blush"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white">
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
