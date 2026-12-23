"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import type { StoreCategory } from "@/types";

export function CategoryGrid({ categories }: { categories: StoreCategory[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand/75">
            Sweet Essentials
          </p>
          <h2 className="font-heading text-3xl font-bold text-brand sm:text-4xl">
            Pick What You&apos;re Looking For
          </h2>
        </div>
        <Link href="/shop" className="text-xs font-bold text-brand hover:underline">
          See Everything →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {categories.map((cat) => {
          const isData = cat.image?.startsWith("data:");
          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <Tilt3DCard maxTilt={7}>
                <Link
                  href={`/collections/${cat.slug}`}
                  className="group block overflow-hidden rounded-[1.85rem] border-2 border-white shadow-sm transition-shadow hover:shadow-soft"
                  style={{ backgroundColor: cat.accentBg || "#FFFFFF" }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-white/40">
                    {isData ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cat.image}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <Image
                        src={cat.image || "https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/studio/prod-romper-front.jpg"}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-1.5 font-heading text-xl font-bold text-brand sm:text-2xl">
                        <span>{cat.emoji || "🌸"}</span>
                        <span className="truncate">{cat.name}</span>
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-cocoa/75">{cat.tagline}</p>
                    </div>
                    <span className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-sm transition-all group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </Tilt3DCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
