import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import type { CustomRequest } from "@/types";

export async function GET() {
  const db = await readDbAsync();
  return NextResponse.json({ requests: db.requests });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const created = await updateDbAsync((db) => {
      const seq = 91 + db.requests.length;
      const newReq: CustomRequest = {
        id: `req-${Date.now()}`,
        requestNumber: `REQ-2026-0${seq}`,
        name: body.name || "Parent",
        whatsappNumber: body.whatsappNumber || "",
        babyAgeSize: body.babyAgeSize || "6-12M",
        requestType: body.requestType || "Out-of-Stock Size Restock",
        itemSkuOrType: body.itemSkuOrType || "",
        preferredColors: body.preferredColors || "Warm Terracotta / Natural",
        quantity: Number(body.quantity || 1),
        budgetRange: body.budgetRange || "Rs. 3,000 – Rs. 6,000",
        referencePhoto: body.referencePhoto || undefined,
        notes: body.notes || "",
        status: "PENDING",
        createdAt: new Date().toISOString(),
      };
      db.requests.unshift(newReq);
      return newReq;
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, quotedPrice } = body;
    const updated = await updateDbAsync((db) => {
      const found = db.requests.find((r) => r.id === id);
      if (!found) return null;
      if (status) found.status = status;
      if (quotedPrice !== undefined) found.quotedPrice = Number(quotedPrice);
      return found;
    });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ request: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
