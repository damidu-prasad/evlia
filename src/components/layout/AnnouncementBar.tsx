"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export function AnnouncementBar() {
  const [text, setText] = useState(
    "Islandwide Delivery across Sri Lanka · Free shipping over Rs. 7,500 · Koko & COD Available"
  );

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.settings?.announcementText) {
          setText(data.settings.announcementText);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-brand px-4 py-2 text-center text-xs font-medium tracking-wide text-cream">
      <span className="inline-flex items-center justify-center gap-1.5">
        <Sparkles size={13} className="text-blush" />
        <span>{text}</span>
      </span>
    </div>
  );
}
