import { NextRequest, NextResponse } from 'next/server';
import { appendAuditLog, extractActor, mutateDb, readDb } from '@/lib/store';
import type { AdminRole, StaffUser } from '@/lib/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({ staffUsers: db.staffUsers, auditLogs: db.auditLogs });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<StaffUser>;
  if (!body.name || !body.email || !body.role) {
    return NextResponse.json({ error: 'Nom, e-mail et rôle obligatoires' }, { status: 400 });
  }
  const actor = extractActor(request);

  const created = mutateDb((db) => {
    const user: StaffUser = {
      id: `st-${Date.now().toString(36)}`,
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      role: body.role as AdminRole,
      twoFactorEnabled: body.twoFactorEnabled ?? true,
      active: body.active ?? true,
      lastLoginAt: new Date().toISOString(),
    };
    db.staffUsers.push(user);
    appendAuditLog(db, {
      ...actor,
      module: 'team',
      action: 'Ajout collaborateur',
      target: user.name,
      details: `Rôle : ${user.role} · 2FA ${user.twoFactorEnabled ? 'activée' : 'désactivée'}`,
    });
    return user;
  });

  return NextResponse.json({ staffUser: created }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const body = (await request.json()) as { id?: string; patch?: Partial<StaffUser> };
  if (!body.id || !body.patch) {
    return NextResponse.json({ error: 'Identifiant et patch requis' }, { status: 400 });
  }
  const actor = extractActor(request);

  const updated = mutateDb((db) => {
    const idx = db.staffUsers.findIndex((u) => u.id === body.id);
    if (idx === -1) return null;
    db.staffUsers[idx] = { ...db.staffUsers[idx], ...body.patch };
    appendAuditLog(db, {
      ...actor,
      module: 'team',
      action: 'Modification droits / sécurité',
      target: db.staffUsers[idx].name,
      details: `Rôle ${db.staffUsers[idx].role} · 2FA ${db.staffUsers[idx].twoFactorEnabled ? 'ON' : 'OFF'} · ${db.staffUsers[idx].active ? 'Actif' : 'Suspendu'}`,
    });
    return db.staffUsers[idx];
  });

  if (!updated) return NextResponse.json({ error: 'Membre introuvable' }, { status: 404 });
  return NextResponse.json({ staffUser: updated });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id requis' }, { status: 400 });

  const actor = extractActor(request);
  const removed = mutateDb((db) => {
    const idx = db.staffUsers.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    const [item] = db.staffUsers.splice(idx, 1);
    appendAuditLog(db, {
      ...actor,
      module: 'team',
      action: 'Suppression accès membre',
      target: item.name,
      details: `${item.email} retiré de l’équipe`,
    });
    return item;
  });

  if (!removed) return NextResponse.json({ error: 'Membre introuvable' }, { status: 404 });
  return NextResponse.json({ deleted: id });
}
