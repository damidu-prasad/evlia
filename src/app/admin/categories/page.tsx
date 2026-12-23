"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Camera, CheckCircle2, Eye } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { StoreCategory } from "@/types";

const PHOTO_PRESETS = [
  { label: "Terracotta Romper Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg" },
  { label: "Peach Blush Smocked Frock", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-frock-blush.jpg" },
  { label: "Toddler Linen Two-Piece", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-toddler-playset.jpg" },
  { label: "Newborn Muslin Swaddle", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-swaddle-newborn.jpg" },
  { label: "Heirloom Gift Box", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-giftbox.jpg" },
  { label: "Accessories Trio", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-accessories.jpg" },
  { label: "Festive Yellow Avurudu Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-festive-baby.jpg" },
  { label: "Laughing Pastel Nursery Baby", url: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg" },
];

const PASTEL_BGS = [
  { label: "Peach Cream", hex: "#FFE8DD" },
  { label: "Cotton Pink", hex: "#FCE7F3" },
  { label: "Mint Leaf", hex: "#E6F4EA" },
  { label: "Buttercup Yellow", hex: "#FEF3C7" },
  { label: "Baby Sky Blue", hex: "#E0F2FE" },
  { label: "Soft Lavender", hex: "#F3E8FF" },
];

const EMOJI_CHOICES = ["🧸", "🌸", "🌿", "☁️", "👒", "🎁", "☀️", "🍼", "🎀", "🦋", "🧦", "🌼"];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [savedMsg, setSavedMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    tagline: "",
    image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg",
    accentBg: "#FFE8DD",
    emoji: "🌼",
  });

  async function load() {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data.categories || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data?.url) {
      setForm((prev) => ({ ...prev, image: data.url }));
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setSavedMsg(`Category "${form.name}" added live to Home, Shop & Product Forms!`);
      setTimeout(() => setSavedMsg(""), 4000);
      setForm({
        name: "",
        tagline: "",
        image: "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/hero-pastel-baby.jpg",
        accentBg: "#FFE8DD",
        emoji: "🌼",
      });
      await load();
    }
  }

  async function handleDelete(id: string) {
    await fetch(`/api/categories?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  return (
    <AdminShell
      title="Categories Manager"
      subtitle="Add or remove baby clothing categories (e.g. Newborn Sets, Sleepwear, Avurudu Special, Blankets). Updates the website immediately!"
    >
      {savedMsg && (
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-sage/30 px-4 py-2 text-xs font-bold text-sage-dark">
          <CheckCircle2 size={15} /> {savedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Add Category Form (Every field clearly labeled!) */}
        <form
          onSubmit={handleCreate}
          className="space-y-4 rounded-3xl border border-brand/35 bg-white p-6 text-xs shadow-soft lg:col-span-7"
        >
          <h2 className="font-heading text-2xl font-bold text-brand">Add a New Category</h2>

          <div>
            <label htmlFor="cat-name" className="block font-bold text-cocoa">
              Category Name *
            </label>
            <p className="text-[11px] text-cocoa/60">
              Name shown on Home Page &amp; Shop filter (e.g. Sleepwear, Avurudu Outfits, Baby Blankets)
            </p>
            <input
              id="cat-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Type category name here..."
              className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 text-sm font-semibold outline-none focus:border-brand"
            />
          </div>

          <div>
            <label htmlFor="cat-tag" className="block font-bold text-cocoa">
              Short Subtitle / Tagline *
            </label>
            <p className="text-[11px] text-cocoa/60">
              1 short friendly line explaining what is inside this category
            </p>
            <input
              id="cat-tag"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="e.g. Ultra-soft organic nightsuits for sweet dreams"
              className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-4 py-2.5 outline-none focus:border-brand"
            />
          </div>

          {/* Emoji Picker */}
          <div>
            <label className="block font-bold text-cocoa">Cute Category Icon</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {EMOJI_CHOICES.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setForm({ ...form, emoji: em })}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-base transition-transform ${
                    form.emoji === em
                      ? "scale-110 border-brand bg-blush-soft"
                      : "border-blush/60 bg-cream"
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Pastel Card Background */}
          <div>
            <label className="block font-bold text-cocoa">Pastel Card Background Color</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {PASTEL_BGS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => setForm({ ...form, accentBg: c.hex })}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 font-semibold ${
                    form.accentBg === c.hex ? "border-brand text-brand" : "border-white text-cocoa"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Photo Upload or Preset */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="flex items-center gap-1 font-bold text-cocoa">
                <Upload size={13} className="text-brand" /> Upload Category Photo
              </label>
              <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand/45 bg-blush-soft/35 px-4 py-2.5 font-bold text-brand hover:bg-blush-soft/65">
                <Camera size={14} /> Choose from Device
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <div>
              <label htmlFor="cat-img" className="block font-bold text-cocoa">
                Or Pick Studio Photo
              </label>
              <select
                id="cat-img"
                value={PHOTO_PRESETS.some((p) => p.url === form.image) ? form.image : ""}
                onChange={(e) => {
                  if (e.target.value) setForm({ ...form, image: e.target.value });
                }}
                className="mt-1.5 w-full rounded-xl border border-blush bg-cream px-3 py-2.5 font-semibold outline-none"
              >
                <option value="">Uploaded Photo</option>
                {PHOTO_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full gap-1.5 py-3 text-sm">
            <Plus size={15} /> Add Category to Website
          </button>
        </form>

        {/* Live Category Card Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-blush bg-blush-soft/35 p-5">
            <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-brand">
              <Eye size={14} /> Live Preview on Home Page
            </p>
            <div
              className="overflow-hidden rounded-[1.75rem] border-2 border-white shadow-soft"
              style={{ backgroundColor: form.accentBg }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={form.image} alt="Category preview" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <span className="inline-flex items-center gap-1.5 font-heading text-2xl font-bold text-brand">
                  <span>{form.emoji}</span>
                  <span>{form.name || "Your Category Name"}</span>
                </span>
                <p className="mt-0.5 text-xs text-cocoa/75">
                  {form.tagline || "Short friendly tagline appears here"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Live Categories */}
      <div className="mt-8">
        <h2 className="font-heading text-2xl font-bold text-brand">
          Current Storefront Categories ({categories.length})
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center gap-3 rounded-2xl border-2 border-white p-3 shadow-sm"
              style={{ backgroundColor: cat.accentBg || "#FFFDF7" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-xl font-bold text-brand">
                  {cat.emoji} {cat.name}
                </p>
                <p className="truncate text-[11px] text-cocoa/75">{cat.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                aria-label={`Delete ${cat.name}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/85 text-cocoa/50 hover:text-red-600"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
