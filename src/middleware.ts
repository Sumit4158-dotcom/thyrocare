import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple middleware without JWT verification
export async function middleware(request: NextRequest) {
  // Only protect /admin routes
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Since we're using client-side auth with localStorage,
    // we can't verify in middleware. So we'll allow the request
    // and let the client component handle auth.
    
    // But we'll add a check for a special case - if there's a 
    // query parameter to bypass (for development)
    const bypass = request.nextUrl.searchParams.get('dev_bypass');
    
    if (process.env.NODE_ENV === 'development' && bypass === 'true') {
      return NextResponse.next();
    }
    
    // In production, still allow the request - the page will check localStorage
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
