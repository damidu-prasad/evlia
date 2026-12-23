-- ============================================================================
-- EVLIA Baby Boutique — Production Supabase (PostgreSQL + Image Storage) Setup
-- Paste & run this entire file ONCE inside Supabase Dashboard -> SQL Editor!
-- ============================================================================

-- 1. Unified Store State Table (Instant zero-config sync with Next.js API routes)
CREATE TABLE IF NOT EXISTS public.evlia_store_state (
  id TEXT PRIMARY KEY DEFAULT 'main',
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Normalized Production Tables (for Analytics, SQL Reporting & Prisma)
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  image_url TEXT,
  accent_bg TEXT DEFAULT '#FDECE4',
  emoji TEXT DEFAULT '🌸',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  category_slug TEXT,
  gender TEXT DEFAULT 'Unisex',
  price_lkr INTEGER NOT NULL,
  compare_at_lkr INTEGER,
  images JSONB DEFAULT '[]'::jsonb,
  colors JSONB DEFAULT '[]'::jsonb,
  variants JSONB DEFAULT '[]'::jsonb,
  fabric TEXT,
  skin_safety TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  channel TEXT NOT NULL DEFAULT 'WEBSITE',
  status TEXT NOT NULL DEFAULT 'NEW',
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  address_line TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT NOT NULL,
  delivery_method TEXT DEFAULT 'STANDARD',
  payment_method TEXT DEFAULT 'COD',
  payment_status TEXT DEFAULT 'PENDING',
  subtotal_lkr INTEGER NOT NULL,
  shipping_fee_lkr INTEGER DEFAULT 0,
  discount_lkr INTEGER DEFAULT 0,
  gift_wrap_fee_lkr INTEGER DEFAULT 0,
  gift_message TEXT,
  promo_code TEXT,
  total_lkr INTEGER NOT NULL,
  courier_name TEXT,
  tracking_number TEXT,
  raw_whatsapp_message TEXT,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.custom_requests (
  id TEXT PRIMARY KEY,
  request_number TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  baby_age_size TEXT,
  request_type TEXT,
  item_sku_or_type TEXT,
  preferred_colors TEXT,
  quantity INTEGER DEFAULT 1,
  budget_range TEXT,
  reference_photo_url TEXT,
  notes TEXT,
  quoted_price_lkr INTEGER,
  status TEXT DEFAULT 'PENDING',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.coupons (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  description TEXT,
  discount_type TEXT DEFAULT 'PERCENT',
  value INTEGER NOT NULL,
  min_order_lkr INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Public Image Storage Bucket for Product Photos, Category Photos & Hero Banners
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'evlia-media',
  'evlia-media',
  true,
  10485760, -- 10 MB per photo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'model/gltf-binary']
)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to view product/storefront images publicly from the CDN
DROP POLICY IF EXISTS "Public read evlia-media" ON storage.objects;
CREATE POLICY "Public read evlia-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'evlia-media');

-- Allow authenticated/service uploads to evlia-media
DROP POLICY IF EXISTS "Service write evlia-media" ON storage.objects;
CREATE POLICY "Service write evlia-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'evlia-media');
