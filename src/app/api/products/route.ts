import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';
import type { BrandId, Product } from '@/lib/types';

function normalize(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get('brand') as BrandId | null;
  const q = searchParams.get('q')?.trim() ?? '';

  const db = readDb();
  let list = db.products;

  if (brand) {
    list = list.filter((p) => p.brand === brand);
  }
  if (q) {
    const nq = normalize(q);
    list = list.filter((p) =>
      normalize(
        [p.name, p.sub, p.cat, p.family ?? '', p.texture ?? '', p.material ?? ''].join(' ')
      ).includes(nq)
    );
  }

  return NextResponse.json({ products: list });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<Product>;
  if (!body.name || !body.brand || !body.cat) {
    return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 });
  }

  const created = mutateDb((db) => {
    const prefix = body.brand === 'essence' ? 'e' : body.brand === 'hair' ? 'h' : 's';
    const nextNum = db.products.filter((p) => p.brand === body.brand).length + 1;
    const product: Product = {
      id: `${prefix}${nextNum}-${Date.now().toString(36).slice(-3)}`,
      brand: body.brand!,
      cat: body.cat!,
      name: body.name!,
      sub: body.sub || body.cat!,
      shape:
        body.shape ||
        (body.brand === 'essence' ? 'bottle' : body.brand === 'hair' ? 'wig' : 'sandal'),
      c: body.c || (body.brand === 'essence' ? '#7A3E5C' : body.brand === 'hair' ? '#2B1D16' : '#2F6B5E'),
      badge: body.badge || 'Nouveau',
      rating: 5.0,
      reviews: 0,
      stock: Number(body.stock ?? 20),
      desc: body.desc || 'Nouvelle création Rak Group.',
      price: body.brand === 'sandale' ? Number(body.price ?? 39000) : undefined,
      sizes: body.brand === 'sandale' ? [36, 37, 38, 39, 40, 41, 42] : undefined,
      out: body.brand === 'sandale' ? [] : undefined,
      variants:
        body.brand === 'essence'
          ? [{ l: '50 ml', p: Number(body.price ?? 32000) }]
          : undefined,
      lengths: body.brand === 'hair' ? [16, 20, 24] : undefined,
      opt2: body.brand === 'hair' ? { label: 'Densité', values: ['150 %', '180 %'] } : undefined,
      base: body.brand === 'hair' ? Number(body.price ?? 95000) : undefined,
      li: body.brand === 'hair' ? 15000 : undefined,
      di: body.brand === 'hair' ? 12000 : undefined,
      family: body.family,
      texture: body.texture,
      material: body.material,
    };
    db.products.unshift(product);
    return product;
  });

  return NextResponse.json({ product: created }, { status: 201 });
}
