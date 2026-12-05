import { NextRequest, NextResponse } from 'next/server';
import { appendAuditLog, extractActor, mutateDb, readDb } from '@/lib/store';
import type { StoreSettings } from '@/lib/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({ settings: db.storeSettings });
}

export async function PUT(request: NextRequest) {
  const body = (await request.json()) as Partial<StoreSettings>;
  const actor = extractActor(request);

  const settings = mutateDb((db) => {
    db.storeSettings = {
      ...db.storeSettings,
      ...body,
    };
    appendAuditLog(db, {
      ...actor,
      module: 'promotions',
      action: 'Mise à jour règles groupe',
      target: 'Paramètres Rak Group',
      details: `Look ${Math.round(db.storeSettings.lookDiscountRate * 100)}% · Livraison offerte dès ${db.storeSettings.freeShippingThreshold} FCFA`,
    });
    return db.storeSettings;
  });

  return NextResponse.json({ settings });
}
