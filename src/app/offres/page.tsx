import { OffersClient } from '@/components/OffersClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function OffresPage() {
  const db = readDb();
  return (
    <OffersClient
      products={db.products}
      flashSales={db.flashSales}
      promotions={db.promotions}
      settings={db.storeSettings}
    />
  );
}
