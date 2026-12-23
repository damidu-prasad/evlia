import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const db = await readDbAsync();
  return NextResponse.json({
    settings: db.settings,
    databaseMode: isSupabaseConfigured() ? "supabase" : "local",
  });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateDbAsync((db) => {
      db.settings = {
        ...db.settings,
        ...body,
        districtFees: body.districtFees
          ? { ...db.settings.districtFees, ...body.districtFees }
          : db.settings.districtFees,
        courierTemplates: body.courierTemplates
          ? { ...db.settings.courierTemplates, ...body.courierTemplates }
          : db.settings.courierTemplates,
        appearance: body.appearance
          ? { ...db.settings.appearance, ...body.appearance }
          : db.settings.appearance,
      };
      return db.settings;
    });
    return NextResponse.json({ settings: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
