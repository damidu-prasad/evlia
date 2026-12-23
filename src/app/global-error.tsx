"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#FFFDF7] p-6 text-center text-[#3B2621]">
        <div className="max-w-md rounded-3xl border border-[#F8C8B4] bg-white p-8 shadow-lg">
          <h1 className="font-serif text-3xl font-bold text-[#9E3520]">EVLIA Baby Boutique</h1>
          <p className="mt-2 text-sm">
            The page went to sleep while you were away. Tap below to wake it right up!
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-5 rounded-full bg-[#9E3520] px-6 py-3 text-xs font-bold text-white"
          >
            Reload EVLIA
          </button>
        </div>
      </body>
    </html>
  );
}
