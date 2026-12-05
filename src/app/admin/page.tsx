import { AdminClient } from '@/components/AdminClient';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const db = readDb();
  return (
    <AdminClient
      initialProducts={db.products}
      initialOrders={db.orders}
      initialTickets={db.savTickets}
      initialAdvice={db.adviceRequests}
    />
  );
}
