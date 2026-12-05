import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';
import type { AdviceRequest } from '@/lib/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({ adviceRequests: db.adviceRequests });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<AdviceRequest>;
  if (!body.firstName || !body.occasion) {
    return NextResponse.json({ error: 'Prénom et occasion requis' }, { status: 400 });
  }

  const created = mutateDb((db) => {
    const reqItem: AdviceRequest = {
      id: `ADV-${Math.floor(1000 + Math.random() * 8999)}`,
      productName: body.productName || 'Rak Hair',
      firstName: body.firstName!,
      occasion: body.occasion!,
      texture: body.texture || 'À définir',
      channel: body.channel || 'WhatsApp',
      message: body.message || '',
      createdAt: new Date().toISOString(),
    };
    db.adviceRequests.unshift(reqItem);
    return reqItem;
  });

  return NextResponse.json({ adviceRequest: created }, { status: 201 });
}
