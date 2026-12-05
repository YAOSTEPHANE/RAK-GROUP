import { CartClient } from '@/components/CartClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function PanierPage() {
  const db = readDb();
  return (
    <CartClient
      products={db.products}
      promotions={db.promotions}
      settings={db.storeSettings}
    />
  );
}
