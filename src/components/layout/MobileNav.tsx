"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Sparkles, Store, User } from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";

export function MobileNav() {
  const pathname = usePathname();
  const cart = useEvliaStore((s) => s.cart);
  const openCart = useEvliaStore((s) => s.openCart);
  const bagCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  if (pathname?.startsWith("/admin")) return null;

  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/shop", label: "Shop", icon: Store },
    { href: "/ai-studio", label: "AI Fit-On", icon: Sparkles },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-blush/70 bg-cream/95 py-2 backdrop-blur md:hidden"
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
              active ? "text-brand font-semibold" : "text-cocoa/70"
            }`}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        );
      })}

      <button
        type="button"
        onClick={openCart}
        className="relative flex flex-col items-center gap-0.5 text-[11px] font-medium text-cocoa/70"
      >
        <div className="relative">
          <ShoppingBag size={20} />
          {bagCount > 0 && (
            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">
              {bagCount}
            </span>
          )}
        </div>
        <span>Bag</span>
      </button>

      <Link
        href="/account"
        className={`flex flex-col items-center gap-0.5 text-[11px] font-medium ${
          pathname?.startsWith("/account") ? "text-brand font-semibold" : "text-cocoa/70"
        }`}
      >
        <User size={20} />
        <span>Account</span>
      </Link>
    </nav>
  );
}
