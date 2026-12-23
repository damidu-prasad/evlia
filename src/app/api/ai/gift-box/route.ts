import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import type { AgeStageKey, Product } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { budget, ageStage, gender, occasion, babyName } = await req.json();
    const maxBudget = Math.max(3000, Number(budget || 8000));
    const stage: AgeStageKey = ageStage || "0-3M";
    const db = readDb();

    // Filter in-stock items matching gender & ageStage (or gift boxes / accessories)
    const eligible = db.products.filter((p) => {
      const genderMatch =
        !gender ||
        gender === "Unisex" ||
        p.gender === "Unisex" ||
        p.gender.toLowerCase() === String(gender).toLowerCase();
      const inStock = p.variants.some((v) => v.stock > 0);
      return genderMatch && inStock;
    });

    // Curate an optimal bundle within budget prioritizing outfit + swaddle/accessory
    const sorted = [...eligible].sort((a, b) => {
      const aStage = a.variants.some((v) => v.ageStage === stage && v.stock > 0) ? 1 : 0;
      const bStage = b.variants.some((v) => v.ageStage === stage && v.stock > 0) ? 1 : 0;
      if (aStage !== bStage) return bStage - aStage;
      return b.price - a.price;
    });

    const curated: Product[] = [];
    let runningTotal = 0;

    for (const prod of sorted) {
      if (curated.length >= 3) break;
      if (runningTotal + prod.price <= maxBudget) {
        curated.push(prod);
        runningTotal += prod.price;
      }
    }

    if (curated.length === 0 && sorted.length > 0) {
      const cheapest = [...sorted].sort((a, b) => a.price - b.price)[0];
      curated.push(cheapest);
      runningTotal = cheapest.price;
    }

    const recipient = babyName ? `little ${babyName}` : "your precious little one";
    const cardNotes: Record<string, string> = {
      Newborn: `Welcome to the world, ${recipient}! May your first days be wrapped in warmth, gentle organic cotton, and endless love. With warmest wishes!`,
      "1st Birthday": `Happy 1st Birthday, ${recipient}! Wishing you a joyful year of first steps, giggles, and sunshine-filled adventures.`,
      "Baby Shower": `Counting down the days until we meet ${recipient}! Here is a little heirloom box of cloud-soft essentials crafted with love for your newest chapter.`,
      "Avurudu / Festival": `Wishing ${recipient} and your family a blessed, bright, and joyful festive season filled with laughter and soft memories!`,
    };

    const giftCardNote =
      cardNotes[String(occasion)] || cardNotes.Newborn;

    const bundleDiscount = curated.length >= 2 ? Math.round(runningTotal * 0.08) : 0;

    return NextResponse.json({
      curatedItems: curated.map((p) => {
        const chosenVariant =
          p.variants.find((v) => v.ageStage === stage && v.stock > 0) ||
          p.variants.find((v) => v.stock > 0) ||
          p.variants[0];
        return {
          product: p,
          selectedStage: chosenVariant?.ageStage || stage,
          selectedColor: chosenVariant?.colorName || p.colors[0]?.name || "Natural",
          selectedColorHex: chosenVariant?.colorHex || p.colors[0]?.hex || "#9E3520",
        };
      }),
      subtotal: runningTotal,
      bundleDiscount,
      finalTotal: runningTotal - bundleDiscount,
      giftCardNote,
      boxTheme:
        gender === "Girl"
          ? "Peach Blush Keepsake Box + Ivory Linen Ribbon"
          : gender === "Boy"
          ? "Soft Sage Keepsake Box + Natural Twine"
          : "Signature EVLIA Cream & Terracotta Heirloom Box",
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
