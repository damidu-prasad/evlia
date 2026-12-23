import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="rounded-[2rem] border border-blush bg-white p-10 shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://wykowfaliycxlguaukoe.supabase.co/storage/v1/object/public/evlia-media/logo/evlia-circle.png" alt="EVLIA" className="mx-auto h-28 w-28 object-contain" />
        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand/70">
          404 · Naptime Detour
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold text-brand">
          Oh dear, this little page wandered off!
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-cocoa/75">
          Let&apos;s head back to our soft organic baby collection or explore our AI Baby Studio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-primary text-xs">
            Go Back to Shop
          </Link>
          <Link href="/" className="btn-secondary text-xs">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
