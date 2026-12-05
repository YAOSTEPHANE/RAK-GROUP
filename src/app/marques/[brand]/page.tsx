import { notFound } from 'next/navigation';
import { BrandCatalogClient } from '@/components/BrandCatalogClient';
import { BRANDS } from '@/data/seed';
import { readDb } from '@/lib/store';
import type { BrandId } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function BrandPage({
  params,
  searchParams,
}: {
  params: Promise<{ brand: string }>;
  searchParams: Promise<{ cat?: string }>;
}) {
  const { brand } = await params;
  const { cat } = await searchParams;
  if (!(brand in BRANDS)) {
    notFound();
  }
  const brandId = brand as BrandId;
  const db = readDb();
  const products = db.products.filter((p) => p.brand === brandId);
  const banner = db.brandBanners.find((b) => b.brand === brandId && b.active);

  const dynamicCats = db.categories
    .filter((c) => c.brand === brandId && c.active)
    .sort((a, b) => a.order - b.order)
    .map((c) => c.name);
  const baseBrand = BRANDS[brandId];
  const mergedBrand = {
    ...baseBrand,
    cats: Array.from(new Set([...dynamicCats, ...baseBrand.cats])),
  };

  return (
    <BrandCatalogClient
      brand={mergedBrand}
      products={products}
      initialCategory={cat}
      banner={banner}
    />
  );
}
