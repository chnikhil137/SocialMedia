import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Add paths that require authentication
const protectedPaths = [
    '/dashboard',
    '/api/instagram',
    '/api/analytics'
]

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value
    const { pathname } = request.nextUrl

    // Check if the path requires authentication
    const isProtectedPath = protectedPaths.some(path => pathname.startsWith(path))

    if (isProtectedPath && !token) {
        // Redirect to login if trying to access a protected route without a token
        const url = new URL('/login', request.url)
        return NextResponse.redirect(url)
    }

    // Redirect to dashboard if logged in and trying to access login/signup or root
    if (token && (pathname === '/login' || pathname === '/signup' || pathname === '/')) {
        const url = new URL('/dashboard', request.url)
        return NextResponse.redirect(url)
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!_next/static|_next/image|favicon.ico).*)',
    ],
}
