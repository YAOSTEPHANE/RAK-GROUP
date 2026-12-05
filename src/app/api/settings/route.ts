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

  const sanitized: Partial<StoreSettings> = { ...body };
  if (typeof sanitized.lookDiscountRate === 'number') {
    sanitized.lookDiscountRate = Math.min(0.5, Math.max(0, sanitized.lookDiscountRate));
  }
  if (typeof sanitized.freeShippingThreshold === 'number') {
    sanitized.freeShippingThreshold = Math.max(0, Math.round(sanitized.freeShippingThreshold));
  }
  if (typeof sanitized.standardShippingFee === 'number') {
    sanitized.standardShippingFee = Math.max(0, Math.round(sanitized.standardShippingFee));
  }
  if (typeof sanitized.expressShippingFee === 'number') {
    sanitized.expressShippingFee = Math.max(0, Math.round(sanitized.expressShippingFee));
  }
  if (typeof sanitized.relayShippingFee === 'number') {
    sanitized.relayShippingFee = Math.max(0, Math.round(sanitized.relayShippingFee));
  }
  if (typeof sanitized.giftWrapFee === 'number') {
    sanitized.giftWrapFee = Math.max(0, Math.round(sanitized.giftWrapFee));
  }
  if (typeof sanitized.limitedMaxQtyPerCustomer === 'number') {
    sanitized.limitedMaxQtyPerCustomer = Math.min(10, Math.max(1, Math.round(sanitized.limitedMaxQtyPerCustomer)));
  }
  if (typeof sanitized.loyaltyFcfaPerPoint === 'number') {
    sanitized.loyaltyFcfaPerPoint = Math.max(10, Math.round(sanitized.loyaltyFcfaPerPoint));
  }
  if (typeof sanitized.defaultLowStockThreshold === 'number') {
    sanitized.defaultLowStockThreshold = Math.max(1, Math.round(sanitized.defaultLowStockThreshold));
  }

  const settings = mutateDb((db) => {
    db.storeSettings = {
      ...db.storeSettings,
      ...sanitized,
    };
    appendAuditLog(db, {
      ...actor,
      module: 'settings',
      action: 'Mise à jour paramètres',
      target: 'Configuration Rak Group',
      details: `Look ${Math.round(db.storeSettings.lookDiscountRate * 100)}% · Livraison offerte dès ${db.storeSettings.freeShippingThreshold} FCFA`,
    });
    return db.storeSettings;
  });

  return NextResponse.json({ settings });
}
