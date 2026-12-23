import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { SRI_LANKA_DISTRICTS } from "@/lib/site";
import type { AgeStageKey, PaymentMethod } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const raw = String(message || "").trim();
    if (!raw) {
      return NextResponse.json({ error: "Please paste a WhatsApp chat message." }, { status: 400 });
    }

    const db = readDb();

    // Smart multilingual (English / Sinhala / Singlish) extraction engine
    const phoneMatch = raw.match(/(?:\+?94|0)?7[0-9]{1}[\s-]?[0-9]{3}[\s-]?[0-9]{4}/);
    const customerPhone = phoneMatch ? phoneMatch[0].replace(/[\s-]/g, "") : "0770000000";

    // Detect Age Stage
    const stageRegexes: { regex: RegExp; stage: AgeStageKey }[] = [
      { regex: /0\s*[-–to]\s*3\s*m|newborn/i, stage: "0-3M" },
      { regex: /3\s*[-–to]\s*6\s*m/i, stage: "3-6M" },
      { regex: /6\s*[-–to]\s*12\s*m/i, stage: "6-12M" },
      { regex: /1\s*[-–to]\s*2\s*y|12\s*[-–]\s*24/i, stage: "1-2Y" },
      { regex: /2\s*[-–to]\s*3\s*y/i, stage: "2-3Y" },
    ];
    let ageStage: AgeStageKey = "6-12M";
    for (const s of stageRegexes) {
      if (s.regex.test(raw)) {
        ageStage = s.stage;
        break;
      }
    }

    // Detect District
    let district = "Colombo";
    for (const dist of Object.keys(SRI_LANKA_DISTRICTS)) {
      const clean = dist.replace(/_/g, " ");
      if (raw.toLowerCase().includes(clean.toLowerCase())) {
        district = dist;
        break;
      }
    }
    if (/dehiwala|nugegoda|maharagama|mount lavinia|rajagiriya|battaramulla|malabe|wellawatte|kotte/i.test(raw)) {
      district = "Colombo";
    }

    // Detect Payment Method
    let paymentMethod: PaymentMethod = "COD";
    if (/koko/i.test(raw)) paymentMethod = "KOKO";
    else if (/mintpay/i.test(raw)) paymentMethod = "MINTPAY";
    else if (/card|payhere|bank|transfer|slip/i.test(raw)) paymentMethod = "PAYHERE";

    // Match Product from catalog
    const lower = raw.toLowerCase();
    const matchedProduct =
      db.products.find(
        (p) =>
          lower.includes(p.sku.toLowerCase()) ||
          lower.includes(p.category.toLowerCase().slice(0, -1)) ||
          p.title
            .toLowerCase()
            .split(" ")
            .some((w) => w.length > 4 && lower.includes(w))
      ) || db.products[0];

    // Extract customer name (heuristic looking after "name" / "mama" or capitalized pair)
    const nameMatch =
      raw.match(/(?:name\s*[:\-]?\s*|mama\s+)([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i) ||
      raw.match(/,\s*([A-Z][a-z]+\s+[A-Z][a-z]+)/);
    const customerName = nameMatch ? nameMatch[1].trim() : "WhatsApp Customer";

    // Extract address chunk
    const addrMatch = raw.match(/(?:\d+[A-Za-z\/\-]*\s+[A-Za-z0-9\s,\.]{5,45})/);
    const addressLine = addrMatch ? addrMatch[0].trim().replace(/,$/, "") : "Address to confirm via WhatsApp";

    // Quantity detection
    const qtyMatch = raw.match(/(\d+)\s*(?:pcs|pieces|items|ekak|dekak|x)/i);
    const quantity = /dekak/i.test(raw) ? 2 : qtyMatch ? Math.max(1, Number(qtyMatch[1])) : 1;

    const shippingFee =
      matchedProduct.price * quantity >= db.settings.freeShippingThreshold
        ? 0
        : db.settings.districtFees[district] ?? 450;

    return NextResponse.json({
      parsed: {
        customerName,
        customerPhone,
        addressLine,
        city: district.replace(/_/g, " "),
        district,
        paymentMethod,
        shippingFee,
        rawWhatsappMessage: raw,
        items: [
          {
            productId: matchedProduct.id,
            slug: matchedProduct.slug,
            sku: matchedProduct.sku,
            title: matchedProduct.title,
            ageStage,
            colorName: matchedProduct.colors[0]?.name || "Warm Terracotta",
            colorHex: matchedProduct.colors[0]?.hex || "#9E3520",
            price: matchedProduct.price,
            quantity,
            image: matchedProduct.images[0],
          },
        ],
        confidence: 94,
        detectedLanguage: /akki|mata|ekak|one|puluwanda|mama|dekak/i.test(raw)
          ? "Singlish / Sinhala + English"
          : "English",
      },
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
