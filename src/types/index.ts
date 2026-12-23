export type AgeStageKey = "0-3M" | "3-6M" | "6-12M" | "1-2Y" | "2-3Y";
export type GenderType = "Boy" | "Girl" | "Unisex";
export type CategoryName = string;

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  image: string;
  accentBg: string; // pastel card accent hex
  emoji: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  ageStage: AgeStageKey;
  colorName: string;
  colorHex: string;
  stock: number;
}

export interface FitOnAngleSet {
  front: string;
  side: string;
  macro: string;
  poseNote: string;
  approxHeightCm: number;
}

export interface ProductReview {
  id: string;
  authorName: string;
  city: string;
  babyAge: string;
  rating: number;
  comment: string;
  photoUrl?: string;
  verified: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  subtitle: string;
  description: string;
  category: CategoryName;
  categorySlug: string;
  gender: GenderType;
  price: number;
  compareAtPrice?: number;
  images: string[];
  fitOnGallery: Partial<Record<AgeStageKey, FitOnAngleSet>>;
  colors: ProductColor[];
  variants: ProductVariant[];
  fabric: string;
  skinSafety: string;
  careInstructions: string[];
  badges: string[];
  isFeatured: boolean;
  isNewArrival: boolean;
  rating: number;
  reviewCount: number;
  glbModelUrl?: string;
  garment3DStyle?: "romper" | "frock" | "twopiece" | "swaddle" | "giftbox";
  completeTheLookSlugs: string[];
  reviews: ProductReview[];
}

export type OrderChannel = "WEBSITE" | "WHATSAPP_MANUAL" | "WHATSAPP_AI_DRAFT";
export type OrderStatus =
  | "DRAFT"
  | "NEW"
  | "CONFIRMED"
  | "PACKING"
  | "DISPATCHED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentMethod = "COD" | "PAYHERE" | "KOKO" | "MINTPAY";
export type DeliveryMethod = "STANDARD" | "COLOMBO_EXPRESS";
export type CourierName = "Domex" | "Koombiyo" | "PromptXP" | "Pronto";

export interface OrderItem {
  productId: string;
  slug: string;
  sku: string;
  title: string;
  ageStage: AgeStageKey;
  colorName: string;
  colorHex: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  channel: OrderChannel;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  addressLine: string;
  city: string;
  district: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  paymentStatus: "PENDING" | "PAID";
  subtotal: number;
  shippingFee: number;
  discount: number;
  giftWrapFee: number;
  giftMessage?: string;
  promoCode?: string;
  total: number;
  courierName?: CourierName;
  trackingNumber?: string;
  rawWhatsappMessage?: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export type CustomRequestStatus = "PENDING" | "QUOTE_SENT" | "APPROVED" | "COMPLETED";

export interface CustomRequest {
  id: string;
  requestNumber: string;
  name: string;
  whatsappNumber: string;
  babyAgeSize: string;
  requestType: string;
  itemSkuOrType: string;
  preferredColors: string;
  quantity: number;
  budgetRange: string;
  referencePhoto?: string;
  notes: string;
  quotedPrice?: number;
  status: CustomRequestStatus;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: "PERCENT" | "FIXED";
  value: number;
  minOrder: number;
  active: boolean;
  usageCount: number;
}

export interface BabyProfile {
  id: string;
  name: string;
  birthday: string;
  gender: GenderType;
  heightCm: number;
  weightKg: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  addressLine: string;
  city: string;
  district: string;
  isDefault?: boolean;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  whatsappOptIn: boolean;
  babyProfiles: BabyProfile[];
  addresses: SavedAddress[];
  createdAt: string;
}

export type SeasonalThemeId =
  | "classic"
  | "avurudu"
  | "christmas"
  | "baby-shower"
  | "sunny-sale";

export type SeasonalEffectType =
  | "none"
  | "snow"
  | "avurudu"
  | "petals"
  | "confetti"
  | "stars";

export interface StorefrontAppearance {
  seasonId: SeasonalThemeId;
  seasonLabel: string;
  seasonalEffect: SeasonalEffectType;
  brandHex: string;
  brandDarkHex: string;
  blushHex: string;
  blushSoftHex: string;
  creamHex: string;
  sageHex: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubtext: string;
  heroCtaText: string;
  heroImage: string;
  showOfferBanner: boolean;
  offerTag: string;
  offerTitle: string;
  offerSubtitle: string;
  offerCode: string;
  offerEndNote: string;
  offerBgHex: string;
  enablePlayfulBubbles: boolean;
}

export interface StoreSettings {
  announcementText: string;
  whatsappNumber: string;
  freeShippingThreshold: number;
  giftWrapFee: number;
  colomboExpressFee: number;
  districtFees: Record<string, number>;
  courierTemplates: Record<CourierName, string>;
  n8nWebhookUrl: string;
  whatsappCloudConnected: boolean;
  appearance: StorefrontAppearance;
}

export interface EvliaDatabase {
  categories: StoreCategory[];
  products: Product[];
  orders: Order[];
  requests: CustomRequest[];
  coupons: Coupon[];
  customers: CustomerAccount[];
  settings: StoreSettings;
}
