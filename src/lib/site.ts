import type { AgeStageKey, CategoryName, CourierName } from "@/types";

export const SITE = {
  name: "EVLIA",
  tagline: "Soft, baby-safe clothing for your little one",
  whatsapp: "94771234567",
  phoneDisplay: "+94 77 123 4567",
  email: "hello@evlia.lk",
  address: "42/B Havelock Road, Colombo 05, Sri Lanka",
  hours: "Mon – Sat · 9:00 AM – 6:30 PM IST",
  freeShippingThreshold: 7500,
  giftWrapFee: 450,
  colomboExpressFee: 650,
  instagram: "https://instagram.com/evlia.lk",
  facebook: "https://facebook.com/evlia.lk",
  tiktok: "https://tiktok.com/@evlia.lk",
};

export const AGE_STAGES: {
  key: AgeStageKey;
  slug: string;
  label: string;
  note: string;
  pose: string;
  heightRange: string;
  weightRange: string;
  approxHeightCm: number;
  minMonths: number;
  maxMonths: number;
}[] = [
  {
    key: "0-3M",
    slug: "0-3m",
    label: "0–3M",
    note: "Newborn",
    pose: "Lying Newborn (~58 cm)",
    heightRange: "50 – 62 cm",
    weightRange: "3.0 – 5.8 kg",
    approxHeightCm: 58,
    minMonths: 0,
    maxMonths: 3,
  },
  {
    key: "3-6M",
    slug: "3-6m",
    label: "3–6M",
    note: "Infant",
    pose: "Propped Infant (~65 cm)",
    heightRange: "62 – 68 cm",
    weightRange: "5.8 – 7.8 kg",
    approxHeightCm: 65,
    minMonths: 3,
    maxMonths: 6,
  },
  {
    key: "6-12M",
    slug: "6-12m",
    label: "6–12M",
    note: "Sitting",
    pose: "Sitting Baby (~72 cm)",
    heightRange: "68 – 78 cm",
    weightRange: "7.8 – 10.2 kg",
    approxHeightCm: 72,
    minMonths: 6,
    maxMonths: 12,
  },
  {
    key: "1-2Y",
    slug: "1-2y",
    label: "1–2Y",
    note: "Toddler",
    pose: "Standing Toddler (~84 cm)",
    heightRange: "78 – 90 cm",
    weightRange: "10.2 – 13.0 kg",
    approxHeightCm: 84,
    minMonths: 12,
    maxMonths: 24,
  },
  {
    key: "2-3Y",
    slug: "2-3y",
    label: "2–3Y",
    note: "Little Child",
    pose: "Active Little Child (~94 cm)",
    heightRange: "90 – 98 cm",
    weightRange: "13.0 – 15.8 kg",
    approxHeightCm: 94,
    minMonths: 24,
    maxMonths: 36,
  },
];

export const CATEGORIES: { name: CategoryName; slug: string; tagline: string; image: string }[] = [
  {
    name: "Rompers",
    slug: "rompers",
    tagline: "Breathable muslin & easy-snap everyday wear",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg",
  },
  {
    name: "Frocks",
    slug: "frocks",
    tagline: "Soft organic linen & hand-smocked silhouettes",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg",
  },
  {
    name: "Two-Piece Sets",
    slug: "two-piece-sets",
    tagline: "Coordinated tops & shorts for active little days",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg",
  },
  {
    name: "Swaddles",
    slug: "swaddles",
    tagline: "Cloud-soft double gauze wraps for peaceful sleep",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg",
  },
  {
    name: "Accessories",
    slug: "accessories",
    tagline: "Sun hats, knit booties & gentle muslin bibs",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-accessories.jpg",
  },
  {
    name: "Gift Boxes",
    slug: "gift-boxes",
    tagline: "Curated heirloom bundles with handwritten notes",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg",
  },
];

export const SRI_LANKA_DISTRICTS: Record<string, number> = {
  Colombo: 350,
  Gampaha: 400,
  Kalutara: 420,
  Kandy: 450,
  Galle: 450,
  Matara: 480,
  Kurunegala: 450,
  Negombo: 400,
  Ratnapura: 480,
  Kegalle: 460,
  Matale: 480,
  Nuwara_Eliya: 520,
  Badulla: 520,
  Anuradhapura: 520,
  Polonnaruwa: 550,
  Hambantota: 520,
  Puttalam: 480,
  Chilaw: 460,
  Batticaloa: 580,
  Trincomalee: 580,
  Ampara: 580,
  Jaffna: 600,
  Vavuniya: 580,
  Mannar: 600,
  Monaragala: 550,
};

export const COURIER_TEMPLATES: Record<CourierName, string> = {
  Domex: "https://domex.lk/tracking?waybill={tracking}",
  Koombiyo: "https://koombiyodelivery.lk/track/{tracking}",
  PromptXP: "https://promptxp.lk/track?id={tracking}",
  Pronto: "https://prontolanka.lk/tracking/{tracking}",
};

export function formatLkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString("en-LK")}`;
}

export function whatsappLink(message: string, customNumber?: string): string {
  const num = (customNumber || SITE.whatsapp).replace(/[^0-9]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function formatDistrictLabel(key: string): string {
  return key.replace(/_/g, " ");
}

export function recommendAgeStageFromMeasurements(
  ageMonths: number,
  weightKg: number,
  heightCm: number
): {
  recommended: AgeStageKey;
  wearMonths: string;
  growthNote: string;
  fitScore: number;
} {
  // Weighted score combining height, weight, and age with ~3-4 months tropical comfort growth allowance
  const heightStage =
    heightCm <= 58 ? 0 : heightCm <= 65 ? 1 : heightCm <= 74 ? 2 : heightCm <= 85 ? 3 : 4;
  const weightStage =
    weightKg <= 5.2 ? 0 : weightKg <= 7.2 ? 1 : weightKg <= 9.6 ? 2 : weightKg <= 12.4 ? 3 : 4;
  const ageStageIdx =
    ageMonths < 2.5 ? 0 : ageMonths < 5.5 ? 1 : ageMonths < 11 ? 2 : ageMonths < 22 ? 3 : 4;

  const combined = Math.min(4, Math.max(heightStage, Math.round((heightStage * 0.5 + weightStage * 0.35 + ageStageIdx * 0.15))));
  const keys: AgeStageKey[] = ["0-3M", "3-6M", "6-12M", "1-2Y", "2-3Y"];
  const recommended = keys[combined];

  const notes: Record<AgeStageKey, string> = {
    "0-3M": "Gentle relaxed drape around the newborn umbilical & diaper area with fold-over comfort cuffs.",
    "3-6M": "Roomy chest & diaper gusset for active kicking and tummy-time with ~3.5 months of growth room.",
    "6-12M": "Easy-stretch breathable fit for sitting, crawling, and Sri Lanka's warm humid days (~4 months wear).",
    "1-2Y": "Comfortable standing & walking stride allowance with soft non-pinch waistbands (~4–5 months wear).",
    "2-3Y": "Generous toddler play allowance with durable flatlock seams built for active exploring (~5+ months wear).",
  };

  return {
    recommended,
    wearMonths: combined <= 1 ? "3 – 4 months" : "4 – 6 months",
    growthNote: notes[recommended],
    fitScore: 96,
  };
}
