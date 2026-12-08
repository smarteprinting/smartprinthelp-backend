import { NextResponse } from 'next/server';
import { getClientIp, logSecurity } from './lib/security';

export const config = {
  matcher: '/api/:path*',
};

export async function middleware(req) {
  const contentLength = Number(req.headers.get('content-length') || 0);

  if (contentLength > 64 * 1024) {
    logSecurity(req, 'BLOCK', 'REQUEST_TOO_LARGE', {
      contentLength,
      clientIp: getClientIp(req),
      path: req.nextUrl.pathname,
    });

    return NextResponse.json(
      { error: 'Request body is too large.' },
      { status: 413 }
    );
  }

  return NextResponse.next();
}
