import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_DB } from '@/data/seed';
import type { StoreDb } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function cloneSeed(): StoreDb {
  return JSON.parse(JSON.stringify(INITIAL_DB)) as StoreDb;
}

export function readDb(): StoreDb {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initial = cloneSeed();
      writeDb(initial);
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw) as StoreDb;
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
