"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  let msg = "Hi EVLIA! I'd love some help picking soft baby outfits.";
  if (pathname?.startsWith("/product/")) {
    const slug = pathname.replace("/product/", "").replace(/-/g, " ");
    msg = `Hi EVLIA! I'm viewing "${slug}" and have a quick question about sizing & delivery.`;
  } else if (pathname === "/checkout" || pathname === "/cart") {
    msg = "Hi EVLIA! I'm at checkout and would love help completing my order via WhatsApp.";
  } else if (pathname === "/ai-studio") {
    msg = "Hi EVLIA! I'm building a baby gift box on AI Studio and would love your advice.";
  } else if (pathname === "/request") {
    msg = "Hi EVLIA! I'd like to inquire about a custom baby outfit / restock request.";
  }

  return (
    <a
      href={whatsappLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 md:bottom-6"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">WhatsApp EVLIA</span>
    </a>
  );
}
