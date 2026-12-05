import { NextRequest, NextResponse } from 'next/server';
import {
  calculateTotals,
  computeBrandBreakdown,
  PAYMENT_OPTIONS,
  SHIPPING_OPTIONS,
} from '@/lib/pricing';
import { mutateDb, readDb } from '@/lib/store';
import type { BrandId, CartItem, Order, OrderItemSnapshot, PaymentId, ShippingId } from '@/lib/types';

export async function GET() {
  const db = readDb();
  const brandTotals: Record<BrandId, number> = { essence: 0, hair: 0, sandale: 0 };
  let multiBrandOrders = 0;

  for (const order of db.orders) {
    if (order.breakdown.length >= 2) multiBrandOrders += 1;
    for (const line of order.breakdown) {
      brandTotals[line.brand] = Math.round((brandTotals[line.brand] + line.net) * 100) / 100;
    }
  }

  return NextResponse.json({
    orders: db.orders,
    metrics: {
      orderCount: db.orders.length,
      totalRevenue: Math.round(db.orders.reduce((s, o) => s + o.total, 0) * 100) / 100,
      multiBrandOrders,
      brandTotals,
    },
  });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    items?: CartItem[];
    shipId?: ShippingId;
    payId?: PaymentId;
    promoCode?: string | null;
    customerName?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    giftWrap?: boolean;
    giftMessage?: string;
  };

  if (!body.items?.length) {
    return NextResponse.json({ error: 'Le panier est vide' }, { status: 400 });
  }

  const result = mutateDb((db) => {
    const productsById = new Map(db.products.map((p) => [p.id, p]));
    const sanitizedItems: CartItem[] = [];
    const snapshots: OrderItemSnapshot[] = [];

    for (const item of body.items!) {
      const product = productsById.get(item.id);
      if (!product || item.qty < 1) continue;
      sanitizedItems.push(item);
      snapshots.push({
        id: product.id,
        brand: product.brand,
        name: product.name,
        label: item.label,
        price: item.price,
        qty: item.qty,
      });
      product.stock = Math.max(0, product.stock - item.qty);
      if (product.limited) {
        product.limited.left = Math.max(0, product.limited.left - item.qty);
      }
    }

    if (!sanitizedItems.length) {
      return null;
    }

    const shipId: ShippingId = body.shipId ?? 'domicile';
    const payId: PaymentId = body.payId ?? 'card';
    const totals = calculateTotals(sanitizedItems, productsById, {
      shipId,
      promoCode: body.promoCode,
    });
    const breakdown = computeBrandBreakdown(snapshots, totals.look + totals.promo);
    const shipLabel = SHIPPING_OPTIONS.find((s) => s.id === shipId)?.t ?? 'Livraison à domicile';
    const payLabel = PAYMENT_OPTIONS.find((p) => p.id === payId)?.t ?? 'Carte bancaire';

    const order: Order = {
      no: `RG-2026-${Math.floor(10500 + Math.random() * 89000)}`,
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      createdAt: new Date().toISOString(),
      customerName: body.customerName?.trim() || 'Mireille Kouassi',
      email: body.email?.trim() || 'mireille.k@email.com',
      phone: body.phone?.trim() || '',
      address: body.address?.trim() || '12 rue des Lilas',
      city: body.city?.trim() || '75011 Paris',
      country: body.country?.trim() || 'France',
      items: snapshots,
      subTotal: totals.sub,
      lookDiscount: totals.look,
      promoDiscount: totals.promo,
      shippingCost: totals.ship,
      total: totals.total,
      status: 1,
      ship: shipLabel,
      pay: payLabel,
      giftWrap: Boolean(body.giftWrap),
      giftMessage: body.giftWrap ? body.giftMessage?.slice(0, 250) : undefined,
      breakdown,
    };

    db.orders.unshift(order);
    db.loyaltyPoints += Math.floor(order.total / 100);
    return order;
  });

  if (!result) {
    return NextResponse.json({ error: 'Aucun article valide dans le panier' }, { status: 400 });
  }

  return NextResponse.json({ order: result }, { status: 201 });
}
