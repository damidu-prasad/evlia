import type { SeasonalThemeId, StoreCategory, StorefrontAppearance } from "@/types";

export const DEFAULT_CATEGORIES: StoreCategory[] = [
  {
    id: "cat-1",
    name: "Rompers",
    slug: "rompers",
    tagline: "Breathable muslin & easy-snap everyday wear",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
    accentBg: "#FDECE4",
    emoji: "🧸",
  },
  {
    id: "cat-2",
    name: "Frocks",
    slug: "frocks",
    tagline: "Soft organic linen & hand-smocked silhouettes",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg",
    accentBg: "#FCE8EE",
    emoji: "🌸",
  },
  {
    id: "cat-3",
    name: "Two-Piece Sets",
    slug: "two-piece-sets",
    tagline: "Coordinated tops & shorts for active little days",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg",
    accentBg: "#EBF3EC",
    emoji: "🌿",
  },
  {
    id: "cat-4",
    name: "Swaddles",
    slug: "swaddles",
    tagline: "Cloud-soft double gauze wraps for peaceful sleep",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg",
    accentBg: "#FDF3DF",
    emoji: "☁️",
  },
  {
    id: "cat-5",
    name: "Accessories",
    slug: "accessories",
    tagline: "Sun hats, knit booties & gentle muslin bibs",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-accessories.jpg",
    accentBg: "#E8F4FA",
    emoji: "👒",
  },
  {
    id: "cat-6",
    name: "Gift Boxes",
    slug: "gift-boxes",
    tagline: "Curated heirloom bundles with handwritten notes",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg",
    accentBg: "#F3ECFA",
    emoji: "🎁",
  },
];

// Harmonized luxury e-commerce palettes calibrated to the exact uploaded EVLIA logo (#FCCDB9 peach + #96351E terracotta)
export const SEASONAL_THEME_PRESETS: Record<SeasonalThemeId, StorefrontAppearance> = {
  classic: {
    seasonId: "classic",
    seasonLabel: "EVLIA Classic Boutique",
    seasonalEffect: "stars",
    brandHex: "#96351E",
    brandDarkHex: "#762614",
    blushHex: "#FCCDB9",
    blushSoftHex: "#FDECE4",
    creamHex: "#FFFDFB",
    sageHex: "#8AA890",
    heroBadge: "100% Baby-Safe Organic Cotton · Sri Lanka",
    heroHeadline: "Soft as a cuddle, made for happy little smiles.",
    heroSubtext:
      "Cloud-soft organic cotton rompers, twirly linen frocks, and cozy baby gift boxes made for Sri Lanka's sunshine. See every outfit on a real baby before you pick a size.",
    heroCtaText: "Shop Baby Clothes",
    heroImage: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-baby.jpg",
    showOfferBanner: true,
    offerTag: "WELCOME GIFT",
    offerTitle: "10% Off Your First EVLIA Baby Order!",
    offerSubtitle: "Plus FREE islandwide delivery on all orders over Rs. 7,500",
    offerCode: "EVLIA10",
    offerEndNote: "Valid on all organic outfits & gift boxes",
    offerBgHex: "#FDECE4",
    enablePlayfulBubbles: true,
  },
  christmas: {
    seasonId: "christmas",
    seasonLabel: "Christmas & Holiday Snow",
    seasonalEffect: "snow",
    brandHex: "#9B2226",
    brandDarkHex: "#78181B",
    blushHex: "#F8D2D4",
    blushSoftHex: "#FDF0F0",
    creamHex: "#FFFEFC",
    sageHex: "#2F6F4E",
    heroBadge: "❄️ Merry Christmas · Cozy Keepsake Baby Gifts",
    heroHeadline: "Magical first Christmas wrapped in cozy cotton.",
    heroSubtext:
      "Heirloom holiday frocks, velvet-soft newborn gift hampers, and handwritten Christmas cards delivered islandwide across Sri Lanka.",
    heroCtaText: "Shop Christmas Gifts",
    heroImage: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg",
    showOfferBanner: true,
    offerTag: "❄️ CHRISTMAS MAGIC",
    offerTitle: "Free Keepsake Gift Wrapping + Rs. 500 Off!",
    offerSubtitle: "Send warmth straight to baby's doorstep with a handwritten card",
    offerCode: "NEWBABY500",
    offerEndNote: "Same-day Colombo holiday delivery available",
    offerBgHex: "#FDECEC",
    enablePlayfulBubbles: true,
  },
  avurudu: {
    seasonId: "avurudu",
    seasonLabel: "Sinhala & Tamil Avurudu",
    seasonalEffect: "avurudu",
    brandHex: "#B45309",
    brandDarkHex: "#8C3D06",
    blushHex: "#FDE19A",
    blushSoftHex: "#FEF6DE",
    creamHex: "#FFFDF7",
    sageHex: "#6F9E78",
    heroBadge: "🌺 Suba Aluth Avuruddak! · Festive Baby Edit",
    heroHeadline: "Bright Avurudu smiles in breezy organic cotton.",
    heroSubtext:
      "Celebrate the Sri Lankan New Year with joyful golden, ivory, and terracotta baby outfits crafted to keep little ones cool all festival day!",
    heroCtaText: "Shop Avurudu Outfits",
    heroImage: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-festive-baby.jpg",
    showOfferBanner: true,
    offerTag: "☀️ AVURUDU SPECIAL",
    offerTitle: "Flat 15% Off All Avurudu Outfits & Sibling Sets!",
    offerSubtitle: "Order early for guaranteed islandwide courier before Avurudu",
    offerCode: "GIFTBOX15",
    offerEndNote: "Limited Festive Stock · Free Gift Wrapping over Rs. 7,500",
    offerBgHex: "#FEF4D6",
    enablePlayfulBubbles: true,
  },
  "baby-shower": {
    seasonId: "baby-shower",
    seasonLabel: "Baby Shower Pastel Dream",
    seasonalEffect: "petals",
    brandHex: "#B5486A",
    brandDarkHex: "#8E3350",
    blushHex: "#FAD4E1",
    blushSoftHex: "#FDF0F5",
    creamHex: "#FFFDFE",
    sageHex: "#87BBA2",
    heroBadge: "🌸 Newborn & Baby Shower Edit · Pastel Organics",
    heroHeadline: "Sweet pastel treasures for baby's grand arrival.",
    heroSubtext:
      "Dreamy peach, mint, and cream newborn sets, cloud-soft swaddles, and bespoke baby shower hampers curated with love.",
    heroCtaText: "Shop Newborn & Gifts",
    heroImage: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg",
    showOfferBanner: true,
    offerTag: "🎀 BABY SHOWER EDIT",
    offerTitle: "Build a Custom Baby Shower Box & Save 15%!",
    offerSubtitle: "Pick your budget in our AI Gift Builder & add a sweet personal note",
    offerCode: "GIFTBOX15",
    offerEndNote: "Includes ribbon keepsake box & card",
    offerBgHex: "#FCEBF1",
    enablePlayfulBubbles: true,
  },
  "sunny-sale": {
    seasonId: "sunny-sale",
    seasonLabel: "Sunny Flash Sale",
    seasonalEffect: "confetti",
    brandHex: "#C93D2B",
    brandDarkHex: "#9E2B1C",
    blushHex: "#FED5B8",
    blushSoftHex: "#FFF1E6",
    creamHex: "#FFFDF9",
    sageHex: "#6CA6CD",
    heroBadge: "🎉 Weekend Sunshine Sale · Up to 20% Off",
    heroHeadline: "Happy colors for sunny days & playful giggles!",
    heroSubtext:
      "Stock up on breathable everyday rompers, linen play sets, and sun hats at joyful weekend prices across Sri Lanka.",
    heroCtaText: "Grab Sale Deals",
    heroImage: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg",
    showOfferBanner: true,
    offerTag: "⚡ FLASH OFFER",
    offerTitle: "Extra 10% Off Everything + Free Delivery Over Rs. 7,500!",
    offerSubtitle: "Cash on Delivery, PayHere & Koko 3× interest-free accepted",
    offerCode: "EVLIA10",
    offerEndNote: "Hurry — popular baby sizes sell out fast!",
    offerBgHex: "#FFEFE2",
    enablePlayfulBubbles: true,
  },
};

export function hexToRgbTriplet(hex: string, fallback = "150 53 30"): string {
  const clean = hex?.replace("#", "").trim();
  if (!clean || (clean.length !== 6 && clean.length !== 3)) return fallback;
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return fallback;
  return `${r} ${g} ${b}`;
}
