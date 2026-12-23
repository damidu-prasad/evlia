import { notFound } from "next/navigation";
import { readDbAsync } from "@/lib/db";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { slug } = await params;
  const { view } = await searchParams;
  const db = await readDbAsync();

  const product = db.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const completeTheLook = product.completeTheLookSlugs
    .map((s) => db.products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Add fallback suggestions so section is rich
  const extraLook = db.products
    .filter((p) => p.slug !== product.slug && !completeTheLook.some((c) => c.slug === p.slug))
    .slice(0, Math.max(0, 4 - completeTheLook.length));

  return (
    <ProductDetailClient
      product={product}
      completeTheLook={[...completeTheLook, ...extraLook]}
      allProducts={db.products}
      initial3D={view === "3d"}
    />
  );
}
