import { readDbAsync } from "@/lib/db";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const dynamic = "force-dynamic";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const db = await readDbAsync();
  const catInfo = db.categories.find((c) => c.slug === category.toLowerCase());

  return (
    <ShopCatalogClient
      initialProducts={db.products}
      categories={db.categories}
      defaultCategory={category}
      title={catInfo ? `${catInfo.emoji || ""} EVLIA ${catInfo.name}`.trim() : `Collection: ${category.replace(/-/g, " ")}`}
      subtitle={
        catInfo?.tagline ||
        "100% organic baby-safe pieces with age-matched Real Baby photo previews."
      }
    />
  );
}
