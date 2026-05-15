import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback_secret_change_me'
);

async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as any;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get('ez_auth_token')?.value;
  const { pathname } = request.nextUrl;

  const isAdminPath = pathname.startsWith('/admin') && pathname !== '/admin/login';
  const isClientPath = pathname.startsWith('/client') && pathname !== '/client/login';

  if (isAdminPath || isClientPath) {
    if (!token) {
      const loginPath = isAdminPath ? '/admin/login' : '/client/login';
      return NextResponse.redirect(new URL(loginPath, request.url));
    }

    const payload = await verifyToken(token);
    if (!payload) {
      const loginPath = isAdminPath ? '/admin/login' : '/client/login';
      return NextResponse.redirect(new URL(loginPath, request.url));
    }

    if (isAdminPath && !['admin', 'super_admin'].includes(payload.role)) {
      return NextResponse.redirect(new URL('/client/login', request.url));
    }

    if (isClientPath && payload.role !== 'client') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/client/:path*'],
};
