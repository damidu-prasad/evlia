"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Boxes,
  Sparkles,
  Tag,
  Users,
  Settings,
  ExternalLink,
  LogOut,
  Smartphone,
  Palette,
  FolderPlus,
} from "lucide-react";
import { useEvliaStore } from "@/store/useEvliaStore";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders Hub", icon: ShoppingBag },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderPlus },
  { href: "/admin/appearance", label: "Website UI & Seasons", icon: Palette },
  { href: "/admin/inventory", label: "Inventory Alerts", icon: Boxes },
  { href: "/admin/requests", label: "Custom Requests", icon: Sparkles },
  { href: "/admin/promotions", label: "Promotions", icon: Tag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const adminAuthenticated = useEvliaStore((s) => s.adminAuthenticated);
  const setAdminAuthenticated = useEvliaStore((s) => s.setAdminAuthenticated);

  useEffect(() => {
    if (!adminAuthenticated && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [adminAuthenticated, pathname, router]);

  if (!adminAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream text-xs text-brand">
        Redirecting to EVLIA Owner Admin Login...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-24 lg:pb-0">
      {/* Top Mobile & Desktop Bar */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-blush/70 bg-white/95 px-4 backdrop-blur lg:px-6">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-icon.png" alt="EVLIA" className="h-10 w-10 rounded-full object-contain" />
            <div>
              <p className="font-heading text-xl font-bold leading-none text-brand">EVLIA Admin</p>
              <p className="text-[10px] font-semibold text-sage-dark">Owner PWA · Mobile-First</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1 rounded-full bg-blush-soft px-3 py-1 text-[11px] font-semibold text-brand md:inline-flex">
            <Smartphone size={12} /> Installable PWA
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-blush bg-cream px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blush-soft"
          >
            Storefront <ExternalLink size={12} />
          </Link>
          <button
            type="button"
            onClick={() => {
              setAdminAuthenticated(false);
              router.push("/admin/login");
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-blush text-cocoa hover:text-brand"
            aria-label="Sign out admin"
          >
            <LogOut size={14} />
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 border-r border-blush/60 bg-white/80 p-4 lg:block lg:min-h-[calc(100vh-4rem)]">
          <nav className="space-y-1">
            {ADMIN_NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-brand text-white shadow-soft"
                      : "text-cocoa hover:bg-blush-soft/70 hover:text-brand"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="mb-6">
            <h1 className="font-heading text-3xl font-bold text-brand sm:text-4xl">{title}</h1>
            {subtitle && <p className="mt-1 text-xs text-cocoa/70">{subtitle}</p>}
          </div>
          {children}
        </main>
      </div>

      {/* Mobile Bottom PWA Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-blush bg-white/95 py-2 backdrop-blur lg:hidden">
        {[
          { href: "/admin", label: "Home", icon: LayoutDashboard },
          { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
          { href: "/admin/products", label: "Products", icon: Package },
          { href: "/admin/categories", label: "Categories", icon: FolderPlus },
          { href: "/admin/appearance", label: "UI Theme", icon: Palette },
        ].map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                active ? "text-brand" : "text-cocoa/60"
              }`}
            >
              <Icon size={19} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
