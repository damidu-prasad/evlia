"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Auto-recover silently if a stale chunk occurred after idle tab return
    if (error?.message?.includes("Loading chunk") || error?.message?.includes("ChunkLoadError")) {
      window.location.reload();
    }
  }, [error]);

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="rounded-[2rem] border border-blush bg-white p-8 shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-24 w-24 object-contain" />
        <h1 className="mt-4 font-heading text-3xl font-bold text-brand">
          Refreshing Your EVLIA Page
        </h1>
        <p className="mt-2 text-xs text-cocoa/75">
          Just a tiny hiccup — tap below to jump right back in!
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={() => reset()} className="btn-primary text-xs">
            Try Again
          </button>
          <Link href="/" className="btn-secondary text-xs">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
