"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AGE_STAGES } from "@/lib/site";

const STAGE_STYLES = [
  { bg: "from-[#FFE5D9] to-[#FFF2EC]", emoji: "🍼", friendly: "0 – 3 Months" },
  { bg: "from-[#FDE6D4] to-[#FFF6EE]", emoji: "🧸", friendly: "3 – 6 Months" },
  { bg: "from-[#E7F2E7] to-[#F5FAF5]", emoji: "🌼", friendly: "6 – 12 Months" },
  { bg: "from-[#FCE8DB] to-[#FFF7F0]", emoji: "👣", friendly: "1 – 2 Years" },
  { bg: "from-[#FBE0E6] to-[#FFF4F6]", emoji: "🦋", friendly: "2 – 3 Years" },
];

export function AgeStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand/75">
            Easy Size Shopping
          </p>
          <h2 className="font-heading text-3xl font-bold text-brand sm:text-4xl">
            How Old is Your Little One?
          </h2>
        </div>
        <Link href="/size-guide" className="text-xs font-bold text-brand hover:underline">
          See Height &amp; Weight Chart →
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {AGE_STAGES.map((stage, i) => {
          const style = STAGE_STYLES[i];
          return (
            <motion.div
              key={stage.key}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
            >
              <Link
                href={`/shop?age=${stage.key}`}
                className={`group flex flex-col items-center justify-center rounded-[2rem] border-2 border-white bg-gradient-to-b ${style.bg} px-4 py-6 text-center shadow-sm transition-shadow hover:shadow-soft`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  {style.emoji}
                </span>
                <span className="mt-3 font-heading text-xl font-bold text-brand">
                  {style.friendly}
                </span>
                <span className="mt-0.5 text-xs font-semibold text-cocoa/75">{stage.note}</span>
                <span className="mt-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-cocoa/65">
                  {stage.heightRange}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
