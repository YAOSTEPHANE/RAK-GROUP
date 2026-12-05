import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { BRAND_ORDER } from '@/data/seed';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = readDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) notFound();

  const complements = BRAND_ORDER.filter((b) => b !== product.brand).flatMap((b) =>
    db.products.filter((p) => p.brand === b).slice(0, 2)
  );

  return <ProductDetailClient product={product} complements={complements} />;
}
