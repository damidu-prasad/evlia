import { readDbAsync } from "@/lib/db";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop Organic Baby Clothing",
  description: "Explore EVLIA's Sri Lankan organic muslin rompers, linen frocks, swaddles, and heirloom baby gift boxes.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ age?: string; category?: string }>;
}) {
  const params = await searchParams;
  const db = await readDbAsync();

  return (
    <ShopCatalogClient
      initialProducts={db.products}
      categories={db.categories}
      defaultAge={params.age || "all"}
      defaultCategory={params.category || "all"}
    />
  );
}
