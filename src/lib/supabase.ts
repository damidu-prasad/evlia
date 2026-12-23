import type { EvliaDatabase } from "@/types";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "evlia-media";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

/**
 * Loads the persisted EVLIA store state from Supabase PostgreSQL (`evlia_store_state`).
 */
export async function fetchDbFromSupabase(): Promise<EvliaDatabase | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/evlia_store_state?id=eq.main&select=data`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as { data?: EvliaDatabase }[];
    return rows?.[0]?.data || null;
  } catch {
    return null;
  }
}

/**
 * Persists the EVLIA store state to Supabase PostgreSQL (`evlia_store_state` + `orders` mirror).
 */
export async function pushDbToSupabase(db: EvliaDatabase): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  try {
    const base = SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(`${base}/rest/v1/evlia_store_state`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        id: "main",
        data: db,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Uploads an image Buffer to Supabase Storage (`evlia-media` bucket) and returns its public CDN URL.
 */
export async function uploadImageToSupabase(
  buffer: Buffer,
  filename: string,
  contentType: string
): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const base = SUPABASE_URL.replace(/\/$/, "");
    const cleanName = filename.replace(/[^a-zA-Z0-9._-]/g, "-");
    const objectPath = `uploads/${Date.now()}-${cleanName}`;

    const res = await fetch(`${base}/storage/v1/object/${BUCKET}/${objectPath}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": contentType || "image/jpeg",
        "x-upsert": "true",
      },
      body: new Uint8Array(buffer),
    });

    if (!res.ok) return null;
    return `${base}/storage/v1/object/public/${BUCKET}/${objectPath}`;
  } catch {
    return null;
  }
}
