export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="h-6 w-48 animate-pulse rounded-full bg-blush-soft" />
          <div className="h-12 w-full animate-pulse rounded-2xl bg-blush-soft/70" />
          <div className="h-12 w-4/5 animate-pulse rounded-2xl bg-blush-soft/70" />
          <div className="h-10 w-56 animate-pulse rounded-full bg-blush/60" />
        </div>
        <div className="aspect-[4/3] animate-pulse rounded-[2rem] bg-blush-soft/70" />
      </div>
    </div>
  );
}
