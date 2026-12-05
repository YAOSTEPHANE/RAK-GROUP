import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_STORE_SETTINGS, INITIAL_DB } from '@/data/seed';
import type { AdminRole, AuditLog, StoreDb } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function cloneSeed(): StoreDb {
  return JSON.parse(JSON.stringify(INITIAL_DB)) as StoreDb;
}

function hydrateDb(rawDb: Partial<StoreDb>): StoreDb {
  const seed = cloneSeed();
  return {
    products: Array.isArray(rawDb.products) && rawDb.products.length ? rawDb.products : seed.products,
    orders: Array.isArray(rawDb.orders) ? rawDb.orders : seed.orders,
    savTickets: Array.isArray(rawDb.savTickets) ? rawDb.savTickets : seed.savTickets,
    adviceRequests: Array.isArray(rawDb.adviceRequests) ? rawDb.adviceRequests : seed.adviceRequests,
    beautyProfile: rawDb.beautyProfile ?? seed.beautyProfile,
    addresses: Array.isArray(rawDb.addresses) ? rawDb.addresses : seed.addresses,
    loyaltyPoints: typeof rawDb.loyaltyPoints === 'number' ? rawDb.loyaltyPoints : seed.loyaltyPoints,
    promotions: Array.isArray(rawDb.promotions) ? rawDb.promotions : seed.promotions,
    flashSales: Array.isArray(rawDb.flashSales) ? rawDb.flashSales : seed.flashSales,
    storeSettings: {
      ...DEFAULT_STORE_SETTINGS,
      ...(rawDb.storeSettings ?? {}),
    },
    stockMovements: Array.isArray(rawDb.stockMovements) ? rawDb.stockMovements : seed.stockMovements,
    stockAlerts: Array.isArray(rawDb.stockAlerts) ? rawDb.stockAlerts : seed.stockAlerts,
    customers: Array.isArray(rawDb.customers) ? rawDb.customers : seed.customers,
    looks: Array.isArray(rawDb.looks) ? rawDb.looks : seed.looks,
    blogPosts: Array.isArray(rawDb.blogPosts) ? rawDb.blogPosts : seed.blogPosts,
    brandBanners: Array.isArray(rawDb.brandBanners) ? rawDb.brandBanners : seed.brandBanners,
    reviews: Array.isArray(rawDb.reviews) ? rawDb.reviews : seed.reviews,
    staffUsers: Array.isArray(rawDb.staffUsers) ? rawDb.staffUsers : seed.staffUsers,
    auditLogs: Array.isArray(rawDb.auditLogs) ? rawDb.auditLogs : seed.auditLogs,
  };
}

export function readDb(): StoreDb {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initial = cloneSeed();
      writeDb(initial);
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreDb>;
    return hydrateDb(parsed);
  } catch {
    return cloneSeed();
  }
}

export function writeDb(db: StoreDb): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

export function mutateDb<T>(fn: (db: StoreDb) => T): T {
  const db = readDb();
  const result = fn(db);
  writeDb(db);
  return result;
}

export function appendAuditLog(
  db: StoreDb,
  entry: Omit<AuditLog, 'id' | 'createdAt'>
): AuditLog {
  const log: AuditLog = {
    id: `aud-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    createdAt: new Date().toISOString(),
    ...entry,
  };
  db.auditLogs.unshift(log);
  if (db.auditLogs.length > 300) {
    db.auditLogs = db.auditLogs.slice(0, 300);
  }
  return log;
}

export function extractActor(request: Request): { actorName: string; actorRole: AdminRole } {
  const actorName = decodeURIComponent(request.headers.get('x-admin-actor') || 'Super Admin');
  const rawRole = (request.headers.get('x-admin-role') || 'super_admin') as AdminRole;
  const validRoles: AdminRole[] = [
    'super_admin',
    'manager_essence',
    'manager_hair',
    'manager_sandale',
    'logistics',
    'sav',
    'marketing',
  ];
  const actorRole = validRoles.includes(rawRole) ? rawRole : 'super_admin';
  return { actorName, actorRole };
}
