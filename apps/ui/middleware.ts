import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Public routes
  const isPublic = pathname.startsWith('/login') || pathname.startsWith('/register')

  // Check if user is trying to access protected routes
  if (!isPublic) {
    // Check for auth session cookie
    const sessionCookie = request.cookies.get('better-auth.session_token')
    
    if (!sessionCookie) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }
  
  // Redirect root to login if not authenticated
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
