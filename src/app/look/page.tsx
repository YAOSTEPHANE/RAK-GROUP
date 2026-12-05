import { LookBuilderClient } from '@/components/LookBuilderClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function LookPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string }>;
}) {
  const { preset } = await searchParams;
  const db = readDb();
  return <LookBuilderClient products={db.products} initialPreset={preset} />;
}
