import fs from 'node:fs';
import { NextResponse } from 'next/server';
import { getContentTypeFromPath, resolveLocalUploadPath } from '@/lib/storage';

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  const target = resolveLocalUploadPath(segments);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    return NextResponse.json({ error: 'Image introuvable' }, { status: 404 });
  }

  const buffer = fs.readFileSync(target);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      'Content-Type': getContentTypeFromPath(target),
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
