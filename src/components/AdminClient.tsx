'use client';

import type { StoreDb } from '@/lib/types';
import { AdminShell } from './admin/AdminShell';

export function AdminClient({ initialDb }: { initialDb: StoreDb }) {
  return <AdminShell initialDb={initialDb} />;
}
