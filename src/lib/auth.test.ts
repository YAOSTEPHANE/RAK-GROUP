import { describe, expect, it } from 'vitest';
import {
  hashPassword,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from './auth';

describe('Rak Group Auth Security', () => {
  it('hashes passwords with unique scrypt salts and verifies accurately', () => {
    const h1 = hashPassword('MonSuperMotDePasse99!');
    const h2 = hashPassword('MonSuperMotDePasse99!');
    expect(h1).not.toBe(h2);
    expect(verifyPassword('MonSuperMotDePasse99!', h1)).toBe(true);
    expect(verifyPassword('MauvaisMotDePasse', h1)).toBe(false);
    expect(verifyPassword('MonSuperMotDePasse99!', 'invalid-hash')).toBe(false);
  });

  it('signs and verifies HMAC session tokens and rejects tampered or expired tokens', () => {
    const token = signSessionToken(
      {
        id: 'usr-1',
        email: 'mireille@example.com',
        fullName: 'Mireille Kouassi',
        role: 'customer',
      },
      3600
    );
    const verified = verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.uid).toBe('usr-1');
    expect(verified?.email).toBe('mireille@example.com');

    // Tampered token
    const tampered = `${token.slice(0, -4)}AAAA`;
    expect(verifySessionToken(tampered)).toBeNull();

    // Expired token
    const expired = signSessionToken(
      {
        id: 'usr-1',
        email: 'mireille@example.com',
        fullName: 'Mireille Kouassi',
        role: 'customer',
      },
      -10
    );
    expect(verifySessionToken(expired)).toBeNull();
  });
});
