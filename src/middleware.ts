import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('ez_auth_token')?.value;
  const { pathname } = request.nextUrl;

  // Define protected paths
  const isAdminPath = pathname.startsWith('/admin') && pathname !== '/admin/login';
  const isClientPath = pathname.startsWith('/client') && pathname !== '/client/login';

  if (isAdminPath || isClientPath) {
    if (!token) {
      const loginPath = isAdminPath ? '/admin/login' : '/client/login';
      const url = new URL(loginPath, request.url);
      return NextResponse.redirect(url);
    }

    const payload = verifyToken(token);
    if (!payload) {
      const loginPath = isAdminPath ? '/admin/login' : '/client/login';
      const url = new URL(loginPath, request.url);
      return NextResponse.redirect(url);
    }

    // Role-based protection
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
