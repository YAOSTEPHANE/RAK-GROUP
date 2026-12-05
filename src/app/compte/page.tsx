import { Suspense } from 'react';
import { AccountClient } from '@/components/AccountClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function ComptePage() {
  const db = readDb();
  return (
    <Suspense fallback={<div className="container" style={{ padding: 60 }}>Chargement…</div>}>
      <AccountClient
        products={db.products}
        initialOrders={db.orders}
        initialTickets={db.savTickets}
        initialProfile={db.beautyProfile}
        initialAddresses={db.addresses}
        loyaltyPoints={db.loyaltyPoints}
      />
    </Suspense>
  );
}
