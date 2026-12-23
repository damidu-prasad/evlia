import fs from "fs";
import path from "path";
import type { EvliaDatabase } from "@/types";
import { INITIAL_DATABASE } from "./seed";
import { DEFAULT_CATEGORIES, SEASONAL_THEME_PRESETS } from "./themes";
import { fetchDbFromSupabase, isSupabaseConfigured, pushDbToSupabase } from "./supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "evlia-db.json");

let memoryCache: EvliaDatabase | null = null;
let lastSupabaseSyncAt = 0;

function cloneInitial(): EvliaDatabase {
  return JSON.parse(JSON.stringify(INITIAL_DATABASE));
}

function hydrateDefaults(db: EvliaDatabase): EvliaDatabase {
  if (!db.categories || db.categories.length === 0) {
    db.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!db.settings.appearance) {
    db.settings.appearance = JSON.parse(JSON.stringify(SEASONAL_THEME_PRESETS.classic));
  } else if (!db.settings.appearance.seasonalEffect) {
    db.settings.appearance.seasonalEffect =
      SEASONAL_THEME_PRESETS[db.settings.appearance.seasonId]?.seasonalEffect || "stars";
  }
  return db;
}

export function readDb(): EvliaDatabase {
  if (memoryCache) return hydrateDefaults(memoryCache);
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf8");
      const parsed = hydrateDefaults(JSON.parse(raw) as EvliaDatabase);
      memoryCache = parsed;
      return parsed;
    }
  } catch {
    // fallback to seed if read-only FS
  }
  const seeded = cloneInitial();
  memoryCache = seeded;
  return seeded;
}

/**
 * Async reader that always stays fresh with Supabase PostgreSQL across serverless instances.
 */
export async function readDbAsync(forceFresh = false): Promise<EvliaDatabase> {
  if (isSupabaseConfigured()) {
    const stale = Date.now() - lastSupabaseSyncAt > 4000;
    if (forceFresh || !memoryCache || stale) {
      const remote = await fetchDbFromSupabase();
      if (remote) {
        memoryCache = hydrateDefaults(remote);
        lastSupabaseSyncAt = Date.now();
        return memoryCache;
      }
      // First-time seed into Supabase
      const seeded = readDb();
      await pushDbToSupabase(seeded);
      lastSupabaseSyncAt = Date.now();
      return seeded;
    }
  }
  return readDb();
}

export async function writeDbAsync(db: EvliaDatabase): Promise<void> {
  memoryCache = db;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
  } catch {
    // Read-only serverless filesystem (Vercel) — Supabase handles persistence!
  }

  if (isSupabaseConfigured()) {
    await pushDbToSupabase(db);
    lastSupabaseSyncAt = Date.now();
  }
}

export function writeDb(db: EvliaDatabase): void {
  void writeDbAsync(db);
}

export async function updateDbAsync<T>(updater: (db: EvliaDatabase) => T): Promise<T> {
  const db = await readDbAsync(true);
  const result = updater(db);
  await writeDbAsync(db);
  return result;
}

export function updateDb<T>(updater: (db: EvliaDatabase) => T): T {
  const db = readDb();
  const result = updater(db);
  void writeDbAsync(db);
  return result;
}
