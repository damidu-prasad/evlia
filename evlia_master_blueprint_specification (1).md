# EVLIA — Master Project Blueprint & Build Specification

> **Document Status:** Locked Baseline (`v1.0.0`)  
> **Usage Rule:** This is the single source of truth for building **EVLIA**. Do **not** remove or overwrite core sections—only append revisions to the **Updates & Changelog** section at the bottom or increment the version number when adding new features.

---

## Table of Contents
1. [Project Vision & Core Principles](#1-project-vision--core-principles)
2. [Brand Identity & Design System](#2-brand-identity--design-system)
3. [Technology Stack](#3-technology-stack)
4. [Public Storefront Pages & Parts (Sitemap)](#4-public-storefront-pages--parts-sitemap)
5. [Customer Auth & Account Pages](#5-customer-auth--account-pages)
6. [Cart, Checkout & Tracking Pages](#6-cart-checkout--tracking-pages)
7. [Trust, Support & Legal Pages](#7-trust-support--legal-pages)
8. [Global Reusable UI Components](#8-global-reusable-ui-components)
9. [Owner Admin Panel Pages (Mobile-First PWA)](#9-owner-admin-panel-pages-mobile-first-pwa)
10. [Real Baby Fit-On, Optional 3D & AI Layer](#10-real-baby-fit-on-optional-3d--ai-layer)
11. [WhatsApp + Web Unified Order Management](#11-whatsapp--web-unified-order-management)
12. [Step-by-Step Build Roadmap](#12-step-by-step-build-roadmap)
13. [Public Launch Checklist](#13-public-launch-checklist)
14. [Updates & Changelog](#14-updates--changelog)

---

## 1. Project Vision & Core Principles

* **Brand Name:** **EVLIA**
* **Business Type:** Public Baby Clothing & Baby Items E-Commerce Platform (Sri Lanka).
* **Primary Audience:** Parents and gift buyers (primarily browsing on mobile phones).
* **Strict Visual Principle:**
  * **No cartoons, no illustrated babies.** Always prioritize **real, photorealistic baby studio photography** and authentic woven fabric textures.
  * **Primary View:** Photorealistic Baby Fit-On Studio (real baby matching selected age stage wearing the selected EVLIA garment or custom product photo).
  * **Secondary View (Optional):** 3D 360° Garment Drape & Growth Allowance Viewer (available via toggle only when the user wants it).
* **Catalog Scope:** Strict store catalog (we sell our own products). Customers **cannot** upload random items for visual search; instead, out-of-stock sizes, custom shades, or bespoke outfits are handled through a dedicated **Request an Item / Custom Order** flow.
* **Operations Reality:** The store owner currently manages orders via **WhatsApp** and does not have a technical background. Therefore:
  * **Website Orders** and **WhatsApp Orders** must feed into **one unified database**.
  * The Admin Panel must be a **mobile-first PWA** (easy one-tap status updates, quick WhatsApp order entry, no 3D modeling knowledge required to add products).

---

## 2. Brand Identity & Design System

### 2.1 Color Palette (Extracted from EVLIA Logo)
*(Confirm exact hex values using Figma/Illustrator eyedropper against the final vector logo.)*

| Role | Color Name | Approx. Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | Warm Terracotta / Rust | `~#9E3520` | Logo text, Primary Buttons (`Add to Bag`, `Checkout`), Active icons, Main Headings |
| **Secondary / Soft BG** | Peach Blush | `~#F8C8B4` | Hero highlights, Promo banners, Age cards backgrounds, Badges |
| **Page Background** | Warm Cream / Ivory | `~#FFFDF7` | Main site background (gentle warm tone instead of harsh white) |
| **Card / Surface** | Clean White | `#FFFFFF` | Product cards, Input boxes, Modals (with soft shadow) |
| **Body Text** | Deep Cocoa / Espresso | `~#3B2621` | Paragraphs & details (warm dark brown instead of pure black) |
| **Accent / Trust** | Soft Sage Green | `~#A8BFA8` | `In Stock`, `100% Organic Cotton`, `Free Delivery` badges |

### 2.2 Typography
* **Headings / Titles:** **Playfair Display** or **Cormorant Garamond** (matches the classic serif style of the EVLIA logo).
* **Body / Buttons / Prices:** **Plus Jakarta Sans** (or **Quicksand / Nunito**) for clean mobile readability.

### 2.3 UI & Visual Appeal Guidelines ("Gentle Baby Boutique" Vibe)
* Use **soft rounded shapes** (`rounded-2xl` cards, `rounded-full` buttons).
* Use **subtle, cute floating animations** (small stars, hearts, clouds drifting gently via `Framer Motion`—never overloaded).
* Use **warm natural daylight photography** of real babies and real garments.

### 2.4 Required Logo Exports
Export 3 clean versions from the original circle sticker logo:
1. **Transparent PNG / SVG (Icon + "EVLIA" Text)** — Website Header / Navbar (no white circle border or drop shadow).
2. **Icon-Only Mark (Mother & Baby silhouette with small heart)** — Browser Favicon, Mobile PWA App Icon, Loading Spinner.
3. **Full Peach Circle Logo** — WhatsApp Business DP, Social Media Profiles, Order Invoices, and Thank You Cards.

---

## 3. Technology Stack

### Frontend & 3D Engine
* **Framework:** **Next.js 15+ (App Router) + TypeScript**
* **Styling & UI:** **Tailwind CSS + shadcn/ui**
* **Animations:** **Framer Motion** (subtle boutique motion)
* **3D Rendering (Optional View):** **Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`)**
* **Mobile AR View:** **Google `<model-viewer>`** (in-browser AR without requiring a separate app)
* **State Management:** **Zustand**

### 3D Asset Pipeline (Optional 360° Garment View)
* **Modeling / Cloth Fit:** **Blender** or **CLO 3D**
* **Format & Compression:** **glTF / `.glb` + Draco Compression (`gltf-transform`)** — target ~1.5 MB to 2.5 MB per file for fast 4G loading.

### Backend, Database & Storage
* **Backend API:** **Node.js (NestJS / Express + TypeScript)** *(or Java Spring Boot)*
* **Database:** **PostgreSQL** (hosted on **Supabase** or **Neon**)
* **ORM:** **Prisma**
* **Caching & Inventory Lock:** **Redis (Upstash)** — prevents double-selling the last stock item across Web and WhatsApp simultaneously.
* **Asset & Media Storage:** **Cloudflare R2** or **AWS S3 + CDN** (Cloudflare R2 recommended to avoid egress fees for images and `.glb` files).

### AI & WhatsApp Automation
* **AI Engine:** **Google Gemini API**
  * Image Generation / Fit-On Studio (pre-cached to CDN for speed & cost control)
  * Size & Growth Predictor
  * Gift Box Stylist
  * WhatsApp Chat Parser (extracting English/Sinhala/Singlish order messages into structured JSON)
* **WhatsApp Automation:** **Meta WhatsApp Cloud API** + **n8n** (self-hosted via Docker)

### Payments & Hosting (Sri Lanka)
* **Payment Gateways:** **PayHere** (Visa/Master/Genie/Frimi), **Koko / Mintpay** (Installments), **Cash on Delivery (COD)**
* **Hosting:** **Vercel** (Next.js frontend) + **Railway / Render / Docker VPS** (Backend API + n8n)

---

## 4. Public Storefront Pages & Parts (Sitemap)

### 4.1 Home Page (`/`)
* **Hero Section:** Real baby outfit photo + warm headline + *"Explore Collection"* & *"Try AI Fit-On"* CTAs.
* **Shop by Age Strip:** Clickable round pastel cards (`0–3M`, `3–6M`, `6–12M`, `1–2Y`, `2–3Y`).
* **Shop by Category:** Rompers, Frocks, Two-Piece Sets, Swaddles, Accessories, Gift Boxes.
* **Featured / New Arrivals Carousel:** Mobile swipeable product cards.
* **Real Baby Fit-On Spotlight:** Mini banner explaining the age-matched real baby preview.
* **AI Gift Box Builder Teaser:** Quick entry to build a gift box by budget.
* **Trust Strip:** Islandwide Delivery, Cash on Delivery, Koko/Mintpay, Baby-Safe Soft Fabrics.
* **Reviews / Real Baby Gallery:** Verified customer photos and feedback.
* **Instagram / Facebook Feed Preview** + **Quick WhatsApp Banner**.

### 4.2 Shop / Collection Page (`/shop` & `/collections/[category]`)
* **Filters Panel (Slide-up Drawer on Mobile):** Age/Size, Gender (`Boy` / `Girl` / `Unisex`), Category, Color Swatches, Price Range, In-Stock Only.
* **Sort Dropdown:** Newest, Price Low-to-High, Popular.
* **Product Grid:** High-res photo, secondary angle on hover, color/size dots, price, Wishlist heart, Quick *"Add to Bag"* / *"Try-On"* badge.

### 4.3 Product Detail + Real Baby Fit-On Page (`/product/[slug]`)
* **Studio Viewer (Left / Top):**
  * **Default:** Real Product Gallery + **Photorealistic Baby Fit-On Studio** (*Front Studio Portrait*, *Side Profile Fit*, *Macro Fabric & Stitch Detail*).
  * **Optional Toggle:** **`Optional 3D 360° View`** (rotate/zoom garment drape & growth allowance).
* **Product Controls (Right / Bottom):**
  * Product Title, SKU, Price, Koko/Mintpay 3-installment preview.
  * **Age / Size Selector** (updates the fit-on baby age stage) + *"Find My Baby's Size (AI)"* link.
  * **Color Swatches** (natural shades / in-stock variants).
  * **Stock Indicator** (`Only 2 left` / `Sold out`).
  * **Primary Actions:** `Add to Bag` + `Order via WhatsApp` (pre-filled SKU, size, color, price).
  * **Out-of-Stock Action:** `Request This Size / Color`.
* **Details Accordions:** Fabric Composition & Skin-Safety, Size Chart (cm/kg), Wash & Care Instructions, Delivery & Return Policy.
* **Reviews & Real Customer Photos.**
* **"Complete the Look"** (matching shoes, cap, bib upsell) + **Recently Viewed Items**.

### 4.4 AI Studio Page (`/ai-studio`)
* **Tab 1: AI Size & Growth Advisor:** Parent enters Age (months), Weight (kg), Height (cm) -> AI recommends best size with ~3–4 months of wear duration and shows matching in-stock items.
* **Tab 2: AI Gift Box Builder:** Budget (`Rs. 3,000`–`Rs. 15,000+`), Baby gender/age, Occasion (`Newborn`, `1st Birthday`, `Baby Shower`) -> AI curates matching in-stock pieces + custom handwritten gift card note.

### 4.5 Request an Item / Custom Order Page (`/request`)
* For out-of-stock sizes, alternate colors, embroidery, sibling matching, or special event outfits.
* **Fields:** Name, WhatsApp Number, Baby Age/Size, Item Type/SKU, Preferred Colors, Quantity, Budget Range, Optional Reference Photo Upload, Notes.

---

## 5. Customer Auth & Account Pages

### 5.1 Auth Pages (`/login`, `/register`, `/forgot-password`)
* Email/Password login.
* **Google Sign-In** & **Phone Number / OTP** (frictionless for mobile parents).
* **Guest Checkout Friendly:** Never force registration before checkout.

### 5.2 Customer Account Dashboard (`/account`)
* **Overview / Profile:** Name, Phone, Email, WhatsApp notifications opt-in.
* **My Baby Profiles:** Save baby's name, birthday, height & weight -> auto-highlights recommended size while browsing + enables birthday offer notifications.
* **My Orders & Tracking:** Order history, downloadable PDF invoice, one-tap reorder.
* **My Requests:** Track custom item requests (`Pending`, `Quote Sent`, `Approved`).
* **Wishlist:** Saved outfits.
* **Saved Addresses:** Home and gift recipient addresses.

---

## 6. Cart, Checkout & Tracking Pages

### 6.1 Slide-Out Cart Drawer & Full Cart Page (`/cart`)
* Thumbnail, selected size/color, quantity `- / +`, remove item.
* Gift Wrap toggle (+ optional fee) & Gift Card message input.
* Promo / Discount code field.
* Free delivery progress bar (e.g., *"Add Rs. 1,200 more for free delivery!"*).

### 6.2 Checkout Page (`/checkout`)
* Clean single-page or 3-step flow:
  1. Contact Info & Delivery Address (Sri Lanka District/City dropdown auto-calculates shipping fee).
  2. Delivery Method (Standard Islandwide Courier / Same-Day Colombo Express).
  3. Payment Method (**Cash on Delivery**, **Card / Bank Transfer via PayHere**, **Koko / Mintpay**).
* Sticky Order Summary + fallback *"Need help? Order on WhatsApp"* link.

### 6.3 Order Confirmation Page (`/order-success/[orderId]`)
* Warm confirmation graphic, Order ID, Summary, WhatsApp confirmation status, optional *"Create account to track easily"* prompt for guests.

### 6.4 Public Order Tracking Page (`/track-order`)
* Lookup without login using **Order ID + Phone Number**.
* Shows visual pipeline: `Confirmed` -> `Packing` -> `With Courier` -> `Delivered` + clickable courier tracking link.

---

## 7. Trust, Support & Legal Pages

*(Mandatory for Sri Lankan payment gateway approvals like PayHere / Koko / Mintpay)*

* **About Us (`/about`):** EVLIA brand story, fabric safety values, why parents trust EVLIA.
* **Size & Care Guide (`/size-guide`):** Age vs Height/Weight chart + gentle fabric wash tips.
* **FAQ & Contact Page (`/faq`, `/contact`):** Common questions, WhatsApp number, Phone, Email, Business Address/Hours, Contact Form.
* **Privacy Policy (`/privacy-policy`)**
* **Terms & Conditions (`/terms`)**
* **Shipping, Return & Size Exchange Policy (`/shipping-returns`)**
* **Custom 404 & Error Pages (`/not-found`):** Soft baby-themed message + *"Go Back to Shop"* CTA.

---

## 8. Global Reusable UI Components

* **Top Announcement Bar:** e.g., *"Islandwide Delivery | Free shipping over Rs. 7,500"*.
* **Sticky Navbar:** Left: EVLIA Logo | Center: Shop, Age Groups, AI Studio, Gift Boxes, Request Item | Right: Search, Wishlist, Account, Cart Count.
* **Mobile Bottom Navigation Bar:** `Home`, `Shop`, `AI Fit-On`, `Bag`, `Account`.
* **Smart Live Search Overlay:** Instant photo + price search results while typing.
* **Floating WhatsApp Button:** Context-aware pre-filled message depending on current page.
* **Footer:** Quick Links, Legal Policies, Social Media (IG/FB/TikTok), Payment Icons, Newsletter/WhatsApp offers signup.

---

## 9. Owner Admin Panel Pages (Mobile-First PWA — `/admin`)

*Installable via mobile browser ("Add to Home Screen") for daily phone management.*

* **Admin Login (`/admin/login`):** Secure role-based auth / 2FA.
* **Dashboard (`/admin`):** Today's sales, Pending orders count, Low-stock alerts, Unread WhatsApp draft orders & Custom requests.
* **Orders Hub (`/admin/orders`):**
  * Unified list of Website Orders + WhatsApp Orders.
  * **Quick Add WhatsApp Order** form.
  * **AI Draft Orders** approval queue (parsed from WhatsApp chats).
  * One-tap status pipeline: `New` -> `Confirmed` -> `Packing` -> `Dispatched` -> `Delivered`.
  * Courier selector (Domex, Koombiyo, PromptXP, Pronto) + tracking number input.
  * Print Shipping Label / PDF Invoice.
* **Products & Fit-On Manager (`/admin/products`):** Add/Edit product, size-wise stock matrix, upload real baby fit-on photos (and optional `.glb` 3D file).
* **Inventory Alerts (`/admin/inventory`):** Quick `- / +` stock adjustments & low-stock notifications.
* **Customer Requests (`/admin/requests`):** View custom/restock requests + one-tap *"Send WhatsApp Quote"*.
* **Gift Boxes & Promo Codes (`/admin/promotions`):** Create coupons and bundle discounts.
* **Customers List (`/admin/customers`):** Order history & repeat buyers.
* **Settings (`/admin/settings`):** District delivery fees, WhatsApp Cloud API / n8n webhook status, Announcement bar text, Courier tracking URL templates.

---

## 10. Real Baby Fit-On, Optional 3D & AI Layer

* **Cost & Speed Rule (Caching):** Pre-generate and cache photorealistic baby fit-on images per product × age stage × color swatch on **Cloudflare R2 / CDN**. Do not rely solely on live per-visitor image generation for standard catalog items—this guarantees instant page loads and low API cost.
* **Age Stages Supported:**
  * `0–3M` — Lying Newborn (~58 cm)
  * `3–6M` — Propped Infant (~65 cm)
  * `6–12M` — Sitting Baby (~72 cm)
  * `1–2Y` — Standing Toddler (~84 cm)
  * `2–3Y` — Active Little Child (~94 cm)
* **Camera Angles:** *Front Studio Portrait*, *Side Profile Fit*, *Macro Fabric & Stitch Detail*.
* **Optional 3D 360° Mode:** Loaded lazily only when the user clicks the 3D toggle (keeps mobile performance fast).
* **AI Features:**
  1. **AI Size & Growth Advisor** (measurements -> best size + wear duration estimate).
  2. **AI Gift Box Stylist** (budget + occasion -> matching in-stock items + card note).
  3. **AI WhatsApp Order Extractor** (English/Sinhala/Singlish chat -> structured draft order in Admin).

---

## 11. WhatsApp + Web Unified Order Management

| Channel | How Order Enters System | Stock & Tracking Flow |
| :--- | :--- | :--- |
| **1. Website Checkout** | Customer checks out via site (COD / PayHere / Koko / Mintpay). | Redis locks stock -> stock deducts automatically -> order enters `/admin/orders` -> auto WhatsApp confirmation sent. |
| **2. "Order via WhatsApp" Button** | Pre-filled SKU, size, color & price message sent to EVLIA WhatsApp. | Owner enters via **Quick WhatsApp Order** form in `/admin/orders` (or AI parses it). |
| **3. Direct WhatsApp Chat (Future-Proof)** | Customer messages EVLIA WhatsApp directly. | n8n + Gemini AI extracts name, phone, address, item -> creates **Draft Order** in `/admin/orders` -> Owner taps **Approve**. |

---

## 12. Step-by-Step Build Roadmap

1. **Phase 1 — Setup & Design Tokens:** Initialize Next.js (App Router) + TypeScript + Tailwind CSS, configure EVLIA brand colors/fonts, add transparent SVG logo & favicon.
2. **Phase 2 — Database & Auth Foundation:** Build PostgreSQL + Prisma schema (`users`, `baby_profiles`, `products`, `product_variants`, `orders`, `order_items`, `custom_requests`, `coupons`, `reviews`), auth (Email, Google, Phone OTP), and guest session support.
3. **Phase 3 — Core Public Storefront & Checkout:** Build Global Navbar/Footer, Home, Shop, Product Page, Cart, Checkout, Order Tracking, and Legal/Policy pages (mobile-first).
4. **Phase 4 — Real Baby Fit-On, Optional 3D & AI Layer:** Connect Cloudflare R2 cached fit-on image pipeline, lazy-loaded 3D `.glb` viewer, AI Size Advisor, and AI Gift Box Builder.
5. **Phase 5 — Admin PWA & WhatsApp Automation:** Build `/admin` mobile-first PWA, Quick WhatsApp Order entry, Custom Request quotes, and Meta WhatsApp Cloud API + n8n webhooks.
6. **Phase 6 — QA & Public Launch:** Payment gateway verification, speed optimization, SEO/Open Graph setup, domain SSL, and analytics.

---

## 13. Public Launch Checklist

- [ ] Transparent SVG logo, Icon-only favicon, and Peach Circle WhatsApp/Invoice logo verified.
- [ ] Open Graph (`og:image`, `og:title`, `og:description`) tags configured for clean WhatsApp & Facebook link previews.
- [ ] All images optimized in WebP/AVIF via Next.js `<Image>`.
- [ ] **PayHere** sandbox tested & live credentials enabled; **Koko / Mintpay** application submitted.
- [ ] Mandatory legal pages live (`Privacy Policy`, `Terms & Conditions`, `Shipping & Returns`).
- [ ] Custom domain (`.lk` / `.com`) + SSL connected on Vercel.
- [ ] Automated PostgreSQL database backups enabled.
- [ ] `sitemap.xml`, `robots.txt`, Google Analytics, and Google Search Console active.
- [ ] WhatsApp Cloud API & courier tracking templates tested end-to-end.

---

## 14. Updates & Changelog

*(Append new updates below without deleting or altering the locked baseline above.)*

| Version | Date | Summary of Update | Updated By |
| :--- | :--- | :--- | :--- |
| `v1.0.0` | 2026-12-17 | Initial locked master blueprint for **EVLIA** (Brand colors, Real Baby Fit-On + optional 3D, Full Public Sitemap, Admin PWA, WhatsApp unification, Tech Stack, Build Roadmap). | Project Lead |
| | | | |