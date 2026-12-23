import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isSupabaseConfigured, uploadImageToSupabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const contentTypeHeader = req.headers.get("content-type") || "";
    let buffer: Buffer;
    let filename = "evlia-photo.jpg";
    let mimeType = "image/jpeg";

    if (contentTypeHeader.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!file || !(file instanceof File)) {
        return NextResponse.json({ error: "No image file provided." }, { status: 400 });
      }
      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json({ error: "Image must be under 10 MB." }, { status: 400 });
      }
      const arrayBuf = await file.arrayBuffer();
      buffer = Buffer.from(arrayBuf);
      filename = file.name || filename;
      mimeType = file.type || mimeType;
    } else {
      const body = await req.json();
      const dataUrl = String(body.dataUrl || "");
      const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json({ error: "Invalid image payload." }, { status: 400 });
      }
      mimeType = match[1];
      const ext = mimeType.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
      filename = body.filename || `photo.${ext}`;
      buffer = Buffer.from(match[2], "base64");
    }

    // 1. Primary Production Path: Upload directly to Supabase Storage Bucket (`evlia-media`)
    if (isSupabaseConfigured()) {
      const cdnUrl = await uploadImageToSupabase(buffer, filename, mimeType);
      if (cdnUrl) {
        return NextResponse.json({ url: cdnUrl, storage: "supabase" });
      }
    }

    // 2. Local Disk Fallback (`public/uploads/...`) for fast local development & self-hosting
    try {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }
      const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      fs.writeFileSync(path.join(uploadsDir, safeName), buffer);
      return NextResponse.json({ url: `/uploads/${safeName}`, storage: "local" });
    } catch {
      // 3. Read-only serverless preview fallback (e.g. Vercel preview before Supabase keys are added)
      const dataUrl = `data:${mimeType};base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl, storage: "inline-demo" });
    }
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 400 });
  }
}
