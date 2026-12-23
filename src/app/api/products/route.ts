import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import type { AgeStageKey, Product } from "@/types";

export async function GET(req: NextRequest) {
  const db = await readDbAsync();
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.toLowerCase().trim();
  const category = searchParams.get("category")?.toLowerCase().trim();
  const age = searchParams.get("age")?.toUpperCase().trim();
  const gender = searchParams.get("gender")?.toLowerCase().trim();
  const inStockOnly = searchParams.get("inStock") === "true";

  let items = db.products;

  if (q) {
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }
  if (category && category !== "all") {
    items = items.filter(
      (p) => p.categorySlug.toLowerCase() === category || p.category.toLowerCase() === category
    );
  }
  if (age && age !== "ALL") {
    items = items.filter((p) => p.variants.some((v) => v.ageStage.toUpperCase() === age));
  }
  if (gender && gender !== "all") {
    items = items.filter(
      (p) => p.gender.toLowerCase() === gender || p.gender === "Unisex"
    );
  }
  if (inStockOnly) {
    items = items.filter((p) => p.variants.some((v) => v.stock > 0));
  }

  return NextResponse.json({ products: items });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = await updateDbAsync((db) => {
      const slug =
        body.slug ||
        `${String(body.title || "evlia-item")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
      const ageStages: AgeStageKey[] = body.ageStages?.length
        ? body.ageStages
        : ["0-3M", "3-6M", "6-12M"];
      const colorName = body.colorName || "Warm Terracotta";
      const colorHex = body.colorHex || "#9E3520";
      const defaultStock = Number(body.initialStock ?? 5);
      const primaryImage = body.imageUrl || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg";

      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        slug,
        sku: body.sku || `EVL-${Math.floor(100 + Math.random() * 900)}`,
        title: body.title || "New EVLIA Organic Outfit",
        subtitle: body.subtitle || "100% Organic Baby-Safe Cotton",
        description:
          body.description ||
          "Breathable, gentle baby clothing tailored for Sri Lanka's tropical climate.",
        category: body.category || "Rompers",
        categorySlug: String(body.category || "Rompers")
          .toLowerCase()
          .replace(/\s+/g, "-"),
        gender: body.gender || "Unisex",
        price: Number(body.price || 3500),
        compareAtPrice: body.compareAtPrice ? Number(body.compareAtPrice) : undefined,
        images: [primaryImage, "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg"],
        fitOnGallery: {
          "0-3M": {
            front: primaryImage,
            side: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-side.jpg",
            macro: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg",
            poseNote: "Lying Newborn Studio Fit",
            approxHeightCm: 58,
          },
          "3-6M": {
            front: primaryImage,
            side: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-side.jpg",
            macro: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg",
            poseNote: "Propped Infant Studio Fit",
            approxHeightCm: 65,
          },
          "6-12M": {
            front: primaryImage,
            side: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-side.jpg",
            macro: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-fabric-macro.jpg",
            poseNote: "Sitting Baby Studio Fit",
            approxHeightCm: 72,
          },
        },
        colors: [{ name: colorName, hex: colorHex }],
        variants: ageStages.map((stage, i) => ({
          id: `var-${Date.now()}-${i}`,
          ageStage: stage,
          colorName,
          colorHex,
          stock: defaultStock,
        })),
        fabric: body.fabric || "100% GOTS-Certified Organic Cotton Muslin",
        skinSafety: "AZO-free dyes · Nickel-free snaps · Tagless label",
        careInstructions: ["Gentle cold wash with baby-safe soap", "Line dry in shade"],
        badges: ["100% Organic Cotton", "New Arrival"],
        isFeatured: Boolean(body.isFeatured),
        isNewArrival: true,
        rating: 5.0,
        reviewCount: 0,
        glbModelUrl: body.glbModelUrl || undefined,
        garment3DStyle: "romper",
        completeTheLookSlugs: ["organic-sun-hat-bib-booties-trio"],
        reviews: [],
      };
      db.products.unshift(newProduct);
      return newProduct;
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, variantId, stockDelta, absoluteStock, review } = body;

    const updated = await updateDbAsync((db) => {
      const prod = db.products.find((p) => p.id === productId || p.slug === productId);
      if (!prod) return null;

      if (variantId) {
        const variant = prod.variants.find((v) => v.id === variantId);
        if (variant) {
          if (typeof absoluteStock === "number") {
            variant.stock = Math.max(0, absoluteStock);
          } else if (typeof stockDelta === "number") {
            variant.stock = Math.max(0, variant.stock + stockDelta);
          }
        }
      }

      if (review) {
        prod.reviews.unshift({
          id: `rev-${Date.now()}`,
          authorName: review.authorName || "Verified Parent",
          city: review.city || "Colombo",
          babyAge: review.babyAge || "6–12M",
          rating: Number(review.rating || 5),
          comment: review.comment || "",
          verified: true,
          createdAt: new Date().toISOString().slice(0, 10),
        });
        prod.reviewCount = prod.reviews.length;
        prod.rating = Number(
          (
            prod.reviews.reduce((sum, r) => sum + r.rating, 0) /
            Math.max(1, prod.reviews.length)
          ).toFixed(1)
        );
      }

      return prod;
    });

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
