import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MobileNav } from "@/components/layout/MobileNav";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SmartSearchOverlay } from "@/components/layout/SmartSearchOverlay";
import { WelcomeMagic } from "@/components/layout/WelcomeMagic";
import { StorefrontThemeProvider } from "@/components/layout/StorefrontThemeProvider";
import { SeasonalEffectsOverlay } from "@/components/layout/SeasonalEffectsOverlay";
import { readDbAsync } from "@/lib/db";
import { hexToRgbTriplet } from "@/lib/themes";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://evlia.lk"),
  title: {
    default: "EVLIA | Organic Baby Clothing & Heirloom Gifts Sri Lanka",
    template: "%s | EVLIA Sri Lanka",
  },
  description:
    "Soft, 100% baby-safe organic clothing & curated gift boxes with Real Baby Fit-On Studio, AI Size Advisor, Koko/Mintpay, COD & islandwide delivery across Sri Lanka.",
  manifest: "/manifest.json",
  icons: {
    icon: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-icon.png",
    apple: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-icon.png",
  },
  openGraph: {
    title: "EVLIA | Organic Baby Clothing Sri Lanka",
    description:
      "Real Baby Fit-On previews, 100% organic cotton muslin & linen baby clothes, AI Gift Box Builder, and islandwide Sri Lanka delivery.",
    type: "website",
    images: [{ url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg", width: 1200, height: 900, alt: "EVLIA Organic Baby Clothing Sri Lanka" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#9E3520",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const db = await readDbAsync();
  const app = db.settings.appearance;

  // Inject live Admin-selected colors right on SSR HTML so there is ZERO color flicker
  const themeStyle = {
    "--evlia-brand": hexToRgbTriplet(app.brandHex, "158 53 32"),
    "--evlia-brand-dark": hexToRgbTriplet(app.brandDarkHex, "130 41 26"),
    "--evlia-blush": hexToRgbTriplet(app.blushHex, "248 200 180"),
    "--evlia-blush-soft": hexToRgbTriplet(app.blushSoftHex, "252 230 220"),
    "--evlia-cream": hexToRgbTriplet(app.creamHex, "255 253 247"),
    "--evlia-sage": hexToRgbTriplet(app.sageHex, "168 191 168"),
  } as React.CSSProperties;

  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} style={themeStyle}>
      <body>
        <StorefrontThemeProvider initialAppearance={app} />
        <SeasonalEffectsOverlay initialEffect={app.seasonalEffect || "stars"} />
        <WelcomeMagic />
        <AnnouncementBar />
        <Navbar />
        <SmartSearchOverlay />
        <CartDrawer />
        <main className="min-h-[70vh] pb-20 md:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileNav />
      </body>
    </html>
  );
}
