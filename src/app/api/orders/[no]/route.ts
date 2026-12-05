import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';
import type { OrderStatus } from '@/lib/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ no: string }> }
) {
  const { no } = await params;
  const db = readDb();
  const order = db.orders.find((o) => o.no === no);
  if (!order) {
    return NextResponse.json({ error: 'Commande introuvable' }, { status: 404 });
  }
  return NextResponse.json({ order });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ no: string }> }
) {
  const { no } = await params;
  const body = (await request.json()) as { status?: OrderStatus };
  if (!body.status || ![1, 2, 3, 4].includes(body.status)) {
    return NextResponse.json({ error: 'Statut invalide' }, { status: 400 });
  }

  const updated = mutateDb((db) => {
    const order = db.orders.find((o) => o.no === no);
    if (!order) return null;
    order.status = body.status!;
    return order;
  });

  if (!updated) {
    return NextResponse.json({ error: 'Commande introuvable' }, { status: 404 });
  }
  return NextResponse.json({ order: updated });
}
