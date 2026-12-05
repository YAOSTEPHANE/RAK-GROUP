import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = readDb();
  const product = db.products.find((p) => p.id === id);
  if (!product) {
    return NextResponse.json({ error: 'Produit introuvable' }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = (await request.json()) as { stock?: number; badge?: string; price?: number };

  const updated = mutateDb((db) => {
    const product = db.products.find((p) => p.id === id);
    if (!product) return null;
    if (typeof body.stock === 'number' && body.stock >= 0) {
      product.stock = body.stock;
      if (product.limited) {
        product.limited.left = Math.min(product.limited.total, body.stock);
      }
    }
    if (typeof body.badge === 'string') {
      product.badge = body.badge || undefined;
    }
    if (typeof body.price === 'number' && body.price > 0) {
      if (typeof product.price === 'number') product.price = body.price;
      else if (typeof product.base === 'number') product.base = body.price;
      else if (product.variants?.[0]) product.variants[0].p = body.price;
    }
    return product;
  });

  if (!updated) {
    return NextResponse.json({ error: 'Produit introuvable' }, { status: 404 });
  }
  return NextResponse.json({ product: updated });
}
