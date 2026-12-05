import { NextRequest, NextResponse } from 'next/server';
import { appendAuditLog, extractActor, mutateDb, readDb } from '@/lib/store';
import type { LineFulfillmentStatus, OrderStatus } from '@/lib/types';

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
  const body = (await request.json()) as {
    status?: OrderStatus;
    carrier?: string;
    trackingNumber?: string;
    internalNote?: string;
    itemFulfillment?: { index: number; status: LineFulfillmentStatus };
    refund?: { amount: number; reason: string; issueVoucher?: boolean };
  };

  if (body.status !== undefined && ![1, 2, 3, 4, 5].includes(body.status)) {
    return NextResponse.json({ error: 'Statut invalide' }, { status: 400 });
  }

  const actor = extractActor(request);
  const updated = mutateDb((db) => {
    const order = db.orders.find((o) => o.no === no);
    if (!order) return null;

    const actions: string[] = [];

    if (body.status !== undefined) {
      order.status = body.status;
      actions.push(`Statut → ${body.status}`);
    }
    if (typeof body.carrier === 'string') {
      order.carrier = body.carrier;
    }
    if (typeof body.trackingNumber === 'string') {
      order.trackingNumber = body.trackingNumber;
      if (body.trackingNumber.trim()) actions.push(`Suivi ${body.trackingNumber}`);
    }
    if (typeof body.internalNote === 'string') {
      order.internalNote = body.internalNote;
    }
    if (body.itemFulfillment) {
      const targetItem = order.items[body.itemFulfillment.index];
      if (targetItem) {
        targetItem.fulfillmentStatus = body.itemFulfillment.status;
        actions.push(`${targetItem.name} → ${body.itemFulfillment.status}`);
      }
    }
    if (body.refund && body.refund.amount > 0) {
      order.refundedAmount = Math.min(
        order.total,
        (order.refundedAmount ?? 0) + Math.round(body.refund.amount)
      );
      order.refundReason = body.refund.reason || 'Remboursement back-office';
      if (order.refundedAmount >= order.total) {
        order.status = 5;
      }
      if (body.refund.issueVoucher) {
        const voucherCode = `AVOIR-${no.slice(-4)}-${Math.floor(100 + Math.random() * 899)}`;
        order.voucherCode = voucherCode;
        db.promotions.unshift({
          id: `promo-${Date.now().toString(36)}`,
          code: voucherCode,
          name: `Avoir commande ${no}`,
          type: 'gift_card',
          value: Math.round(body.refund.amount),
          minOrder: 0,
          scope: 'all',
          stackableWithLook: true,
          maxUses: 1,
          usedCount: 0,
          startsAt: new Date().toISOString().slice(0, 10),
          endsAt: '2027-12-31',
          active: true,
          createdAt: new Date().toISOString(),
        });
        actions.push(`Avoir émis ${voucherCode}`);
      } else {
        actions.push(`Remboursement ${body.refund.amount} FCFA`);
      }
    }

    appendAuditLog(db, {
      ...actor,
      module: 'orders',
      action: 'Mise à jour commande',
      target: order.no,
      details: actions.join(' · ') || 'Informations logistiques enregistrées',
    });

    return order;
  });

  if (!updated) {
    return NextResponse.json({ error: 'Commande introuvable' }, { status: 404 });
  }
  return NextResponse.json({ order: updated });
}
