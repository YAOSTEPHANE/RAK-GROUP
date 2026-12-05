import crypto from 'node:crypto';
import type { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import type { AuthUser, PublicAuthUser } from './types';

export const SESSION_COOKIE_NAME = 'rak_session';

const DEFAULT_DEV_SECRET = 'rak-group-dev-session-secret-2026-abidjan-dakar-paris';

function getAuthSecret(): string {
  return (process.env.AUTH_SECRET && process.env.AUTH_SECRET.trim()) || DEFAULT_DEV_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derivedBuf = crypto.scryptSync(password, salt, 64);
    if (keyBuf.length !== derivedBuf.length) return false;
    return crypto.timingSafeEqual(keyBuf, derivedBuf);
  } catch {
    return false;
  }
}

export interface SessionPayload {
  uid: string;
  email: string;
  fullName: string;
  role: 'customer' | 'admin';
  iat: number;
  exp: number;
}

function encodeBase64Url(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function decodeBase64Url(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function signData(data: string): string {
  return crypto
    .createHmac('sha256', getAuthSecret())
    .update(data)
    .digest('base64url');
}

export function signSessionToken(
  user: Pick<PublicAuthUser, 'id' | 'email' | 'fullName' | 'role'>,
  maxAgeSeconds = 60 * 60 * 24 * 7
): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    uid: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    iat: nowSec,
    exp: nowSec + maxAgeSeconds,
  };
  const encoded = encodeBase64Url(JSON.stringify(payload));
  const sig = signData(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = signData(encoded);
  try {
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    const decoded = JSON.parse(decodeBase64Url(encoded)) as SessionPayload;
    if (!decoded || !decoded.uid || !decoded.exp) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (decoded.exp < nowSec) return null;
    return decoded;
  } catch {
    return null;
  }
}

export function toPublicUser(user: AuthUser): PublicAuthUser {
  const { passwordHash: _ignored, ...rest } = user;
  void _ignored;
  return rest;
}

export function getSessionFromCookies(
  cookieStore: ReadonlyRequestCookies
): SessionPayload | null {
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}
