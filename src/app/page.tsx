import { Hero } from "@/components/home/Hero";
import { SeasonalOfferBanner } from "@/components/home/SeasonalOfferBanner";
import { BabyGrowthScroll3D } from "@/components/home/BabyGrowthScroll3D";
import { AgeStrip } from "@/components/home/AgeStrip";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TrustStrip } from "@/components/home/TrustStrip";
import { HomeClientSections } from "@/components/home/HomeClientSections";
import { readDbAsync } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDbAsync();
  return (
    <>
      <Hero appearance={db.settings.appearance} />
      <SeasonalOfferBanner appearance={db.settings.appearance} />
      <BabyGrowthScroll3D />
      <AgeStrip />
      <CategoryGrid categories={db.categories} />
      <HomeClientSections products={db.products} />
      <TrustStrip />
    </>
  );
}
