import { NextRequest, NextResponse } from 'next/server';
import { mutateDb, readDb } from '@/lib/store';
import type { BeautyProfile, CustomerAddress } from '@/lib/types';

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    beautyProfile: db.beautyProfile,
    addresses: db.addresses,
    loyaltyPoints: db.loyaltyPoints,
  });
}

export async function PUT(request: NextRequest) {
  const body = (await request.json()) as {
    beautyProfile?: BeautyProfile;
    newAddress?: Omit<CustomerAddress, 'id'>;
    defaultAddressId?: string;
  };

  const result = mutateDb((db) => {
    if (body.beautyProfile) {
      db.beautyProfile = body.beautyProfile;
    }
    if (body.newAddress) {
      const id = `addr-${Date.now().toString(36)}`;
      if (body.newAddress.isDefault) {
        db.addresses.forEach((a) => (a.isDefault = false));
      }
      db.addresses.push({ ...body.newAddress, id });
    }
    if (body.defaultAddressId) {
      db.addresses.forEach((a) => {
        a.isDefault = a.id === body.defaultAddressId;
      });
    }
    return {
      beautyProfile: db.beautyProfile,
      addresses: db.addresses,
      loyaltyPoints: db.loyaltyPoints,
    };
  });

  return NextResponse.json(result);
}
