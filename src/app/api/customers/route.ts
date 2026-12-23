import { NextResponse } from "next/server";
import { readDbAsync } from "@/lib/db";

export async function GET() {
  const db = await readDbAsync();
  // Merge registered customers + order-derived customer summaries
  const map = new Map<
    string,
    {
      name: string;
      phone: string;
      email: string;
      ordersCount: number;
      totalSpent: number;
      lastOrderDate: string;
      babyCount: number;
      whatsappOptIn: boolean;
    }
  >();

  for (const c of db.customers) {
    map.set(c.phone, {
      name: c.name,
      phone: c.phone,
      email: c.email,
      ordersCount: 0,
      totalSpent: 0,
      lastOrderDate: c.createdAt,
      babyCount: c.babyProfiles.length,
      whatsappOptIn: c.whatsappOptIn,
    });
  }

  for (const o of db.orders) {
    const existing = map.get(o.customerPhone);
    if (existing) {
      existing.ordersCount += 1;
      existing.totalSpent += o.total;
      if (o.createdAt > existing.lastOrderDate) existing.lastOrderDate = o.createdAt;
    } else {
      map.set(o.customerPhone, {
        name: o.customerName,
        phone: o.customerPhone,
        email: o.customerEmail || "Guest Checkout",
        ordersCount: 1,
        totalSpent: o.total,
        lastOrderDate: o.createdAt,
        babyCount: 0,
        whatsappOptIn: true,
      });
    }
  }

  return NextResponse.json({ customers: Array.from(map.values()) });
}
