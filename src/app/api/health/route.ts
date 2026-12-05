import { NextResponse } from 'next/server';
import { isBlobConfigured } from '@/lib/storage';
import { readDb } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    status: 'ok',
    service: 'rak-group-marketplace',
    timestamp: new Date().toISOString(),
    blobConfigured: isBlobConfigured(),
    environment: process.env.VERCEL ? 'vercel' : 'local',
    counts: {
      products: db.products.length,
      categories: db.categories.length,
      orders: db.orders.length,
      looks: db.looks.length,
    },
  });
}
