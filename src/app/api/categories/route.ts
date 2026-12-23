import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, updateDbAsync } from "@/lib/db";
import type { StoreCategory } from "@/types";

export async function GET() {
  const db = await readDbAsync();
  return NextResponse.json({ categories: db.categories });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Category Name is required." }, { status: 400 });
    }

    const created = await updateDbAsync((db) => {
      const slug =
        String(body.slug || name)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || `cat-${Date.now()}`;

      const item: StoreCategory = {
        id: `cat-${Date.now()}`,
        name,
        slug,
        tagline: String(body.tagline || "Soft, baby-safe organic essentials"),
        image: String(body.image || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg"),
        accentBg: String(body.accentBg || "#FFE8DD"),
        emoji: String(body.emoji || "🌸"),
      };
      db.categories.push(item);
      return item;
    });

    return NextResponse.json({ category: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, name, tagline, image, accentBg, emoji } = body;
    const updated = await updateDbAsync((db) => {
      const found = db.categories.find((c) => c.id === id);
      if (!found) return null;
      if (name) {
        found.name = String(name).trim();
        found.slug = found.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      }
      if (tagline !== undefined) found.tagline = String(tagline);
      if (image) found.image = String(image);
      if (accentBg) found.accentBg = String(accentBg);
      if (emoji) found.emoji = String(emoji);
      return found;
    });
    if (!updated) return NextResponse.json({ error: "Category not found" }, { status: 404 });
    return NextResponse.json({ category: updated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing category id" }, { status: 400 });

  await updateDbAsync((db) => {
    db.categories = db.categories.filter((c) => c.id !== id);
  });
  return NextResponse.json({ deleted: true });
}
