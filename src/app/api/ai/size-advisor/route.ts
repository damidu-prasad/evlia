import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { recommendAgeStageFromMeasurements } from "@/lib/site";

export async function POST(req: NextRequest) {
  try {
    const { ageMonths, weightKg, heightCm, gender } = await req.json();
    const age = Number(ageMonths ?? 6);
    const weight = Number(weightKg ?? 7.8);
    const height = Number(heightCm ?? 68);

    const rec = recommendAgeStageFromMeasurements(age, weight, height);
    const db = readDb();

    // Filter matching in-stock items for that recommended age stage
    const matchingProducts = db.products.filter((p) => {
      const genderOk =
        !gender ||
        gender === "Unisex" ||
        p.gender === "Unisex" ||
        p.gender.toLowerCase() === String(gender).toLowerCase();
      const hasStock = p.variants.some(
        (v) => v.ageStage === rec.recommended && v.stock > 0
      );
      return genderOk && hasStock;
    });

    // Optional live Gemini API enhancement if GEMINI_API_KEY is configured
    let aiStylistTip = rec.growthNote;
    if (process.env.GEMINI_API_KEY) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are EVLIA's Sri Lankan baby clothing size advisor. A parent has a ${age}-month-old baby (${weight} kg, ${height} cm). We recommend EVLIA size ${rec.recommended}. Give a warm, reassuring 2-sentence fit & tropical comfort advice.`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) aiStylistTip = text.trim();
        }
      } catch {
        // Keep deterministic recommendation cleanly
      }
    }

    return NextResponse.json({
      recommendedSize: rec.recommended,
      wearDuration: rec.wearMonths,
      fitConfidence: rec.fitScore,
      stylistNote: aiStylistTip,
      matchingProducts,
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
