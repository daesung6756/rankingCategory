import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

const publicPaths = ['/login', '/api'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths and API routes
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check for token
  const token = request.cookies.get('admin-token')?.value;

  console.log('Middleware - pathname:', pathname);
  console.log('Middleware - token:', token ? 'exists' : 'missing');

  if (!token) {
    console.log('Middleware - redirecting to login (no token)');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Simple check - just verify token exists for now
  // Edge runtime doesn't support jsonwebtoken library well
  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/users/:path*', '/posts/:path*', '/comments/:path*', '/categories/:path*', '/settings/:path*'],
};
