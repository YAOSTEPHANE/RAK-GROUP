import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';
import type { SavTicket } from '@/lib/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({ tickets: db.savTickets });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<SavTicket>;
  if (!body.orderNo || !body.itemName || !body.type) {
    return NextResponse.json({ error: 'Champs obligatoires manquants' }, { status: 400 });
  }

  const ticket = mutateDb((db) => {
    const item: SavTicket = {
      id: `SAV-${Math.floor(2300 + Math.random() * 7600)}`,
      orderNo: body.orderNo!,
      itemName: body.itemName!,
      type: body.type!,
      reason: body.reason || 'Autre',
      comment: body.comment || '',
      status: 'Ouvert',
      createdAt: new Date().toISOString(),
    };
    db.savTickets.unshift(item);
    return item;
  });

  return NextResponse.json({ ticket }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const body = (await request.json()) as { id?: string; status?: SavTicket['status'] };
  if (!body.id || !body.status) {
    return NextResponse.json({ error: 'Identifiant et statut requis' }, { status: 400 });
  }

  const updated = mutateDb((db) => {
    const ticket = db.savTickets.find((t) => t.id === body.id);
    if (!ticket) return null;
    ticket.status = body.status!;
    return ticket;
  });

  if (!updated) {
    return NextResponse.json({ error: 'Ticket introuvable' }, { status: 404 });
  }
  return NextResponse.json({ ticket: updated });
}
