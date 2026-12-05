import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'linzer-examples-ffapp-web',
    version: process.env['APP_VERSION'] ?? '0.1.0',
    timestamp: new Date().toISOString(),
  });
}
