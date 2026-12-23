import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import type { Order, OrderChannel, OrderItem, OrderStatus } from "@/types";

export async function GET(req: NextRequest) {
  const db = await readDbAsync();
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();
  const phone = searchParams.get("phone")?.replace(/[^0-9]/g, "");

  if (orderNumber) {
    const match = db.orders.find((o) => {
      const sameOrder =
        o.orderNumber.toUpperCase() === orderNumber || o.id.toUpperCase() === orderNumber;
      if (!sameOrder) return false;
      if (!phone) return true;
      const cleanCust = o.customerPhone.replace(/[^0-9]/g, "");
      return cleanCust.endsWith(phone.slice(-7)) || phone.endsWith(cleanCust.slice(-7));
    });
    if (!match) {
      return NextResponse.json(
        { error: "No order found matching that Order ID and phone number." },
        { status: 404 }
      );
    }
    return NextResponse.json({ order: match, settings: db.settings });
  }

  return NextResponse.json({ orders: db.orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const channel: OrderChannel = body.channel || "WEBSITE";
    const status: OrderStatus =
      body.status || (channel === "WHATSAPP_AI_DRAFT" ? "DRAFT" : "NEW");

    const order = await updateDbAsync((db) => {
      const items: OrderItem[] = body.items || [];

      // Atomic stock lock & deduction (skip only if DRAFT waiting owner approval)
      if (status !== "DRAFT") {
        for (const item of items) {
          const prod = db.products.find(
            (p) => p.id === item.productId || p.slug === item.slug || p.sku === item.sku
          );
          if (prod) {
            const variant = prod.variants.find(
              (v) =>
                v.ageStage === item.ageStage &&
                (!item.colorName ||
                  v.colorName.toLowerCase() === item.colorName.toLowerCase())
            );
            if (variant && variant.stock >= item.quantity) {
              variant.stock -= item.quantity;
            }
          }
        }
      }

      if (body.promoCode) {
        const coupon = db.coupons.find(
          (c) => c.code.toUpperCase() === String(body.promoCode).toUpperCase()
        );
        if (coupon) coupon.usageCount += 1;
      }

      const seq = 1045 + db.orders.length;
      const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      const shippingFee = Number(body.shippingFee ?? 0);
      const discount = Number(body.discount ?? 0);
      const giftWrapFee = Number(body.giftWrapFee ?? 0);
      const total = Math.max(0, subtotal + shippingFee + giftWrapFee - discount);
      const now = new Date().toISOString();

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: `EVL-2026-${seq}`,
        channel,
        status,
        customerName: body.customerName || "Guest Parent",
        customerPhone: body.customerPhone || "",
        customerEmail: body.customerEmail || undefined,
        addressLine: body.addressLine || "",
        city: body.city || "",
        district: body.district || "Colombo",
        deliveryMethod: body.deliveryMethod || "STANDARD",
        paymentMethod: body.paymentMethod || "COD",
        paymentStatus: body.paymentMethod === "COD" ? "PENDING" : "PAID",
        subtotal,
        shippingFee,
        discount,
        giftWrapFee,
        giftMessage: body.giftMessage || undefined,
        promoCode: body.promoCode || undefined,
        total,
        courierName: body.courierName || undefined,
        trackingNumber: body.trackingNumber || undefined,
        rawWhatsappMessage: body.rawWhatsappMessage || undefined,
        items,
        createdAt: now,
        updatedAt: now,
      };

      db.orders.unshift(newOrder);
      return newOrder;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, status, courierName, trackingNumber, paymentStatus } = body;

    const updated = await updateDbAsync((db) => {
      const ord = db.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!ord) return null;

      // If approving an AI Draft -> deduct inventory now
      if (ord.status === "DRAFT" && status && status !== "DRAFT" && status !== "CANCELLED") {
        for (const item of ord.items) {
          const prod = db.products.find(
            (p) => p.id === item.productId || p.slug === item.slug || p.sku === item.sku
          );
          const variant = prod?.variants.find((v) => v.ageStage === item.ageStage);
          if (variant && variant.stock >= item.quantity) {
            variant.stock -= item.quantity;
          }
        }
      }

      if (status) ord.status = status;
      if (courierName !== undefined) ord.courierName = courierName;
      if (trackingNumber !== undefined) ord.trackingNumber = trackingNumber;
      if (paymentStatus) ord.paymentStatus = paymentStatus;
      ord.updatedAt = new Date().toISOString();
      return ord;
    });

    if (!updated) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ order: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
