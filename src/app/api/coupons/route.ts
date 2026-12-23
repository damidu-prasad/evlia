import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import type { Coupon } from "@/types";

export async function GET() {
  const db = await readDbAsync();
  return NextResponse.json({ coupons: db.coupons });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (body.action === "validate") {
      const db = await readDbAsync();
      const code = String(body.code || "").trim().toUpperCase();
      const subtotal = Number(body.subtotal || 0);
      const coupon = db.coupons.find((c) => c.code.toUpperCase() === code && c.active);
      if (!coupon) {
        return NextResponse.json({ error: "Invalid or expired promo code." }, { status: 404 });
      }
      if (subtotal < coupon.minOrder) {
        return NextResponse.json(
          { error: `Minimum order of Rs. ${coupon.minOrder.toLocaleString()} required for ${coupon.code}.` },
          { status: 400 }
        );
      }
      const discount =
        coupon.discountType === "PERCENT"
          ? Math.round((subtotal * coupon.value) / 100)
          : coupon.value;
      return NextResponse.json({ coupon, discount });
    }

    const created = await updateDbAsync((db) => {
      const newCoupon: Coupon = {
        id: `cpn-${Date.now()}`,
        code: String(body.code || "EVLIA").trim().toUpperCase(),
        description: body.description || "Special EVLIA offer",
        discountType: body.discountType === "FIXED" ? "FIXED" : "PERCENT",
        value: Number(body.value || 10),
        minOrder: Number(body.minOrder || 0),
        active: true,
        usageCount: 0,
      };
      db.coupons.unshift(newCoupon);
      return newCoupon;
    });
    return NextResponse.json({ coupon: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const updated = await updateDbAsync((db) => {
    const c = db.coupons.find((x) => x.id === body.id);
    if (!c) return null;
    if (typeof body.active === "boolean") c.active = body.active;
    return c;
  });
  return NextResponse.json({ coupon: updated });
}
