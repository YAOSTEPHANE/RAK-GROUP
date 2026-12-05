import { LookBuilderClient } from '@/components/LookBuilderClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function LookPage() {
  const db = readDb();
  return <LookBuilderClient products={db.products} />;
}
