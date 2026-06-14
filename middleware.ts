import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || 'aems-secret-key-change-in-production'
)

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect student dashboard
  if (pathname.startsWith('/dashboard/student')) {
    const token = request.cookies.get('aems-token')?.value
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    try {
      const { payload } = await jwtVerify(token, secret)
      if (payload.role !== 'student') {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
    } catch {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  // Protect admin dashboard
  if (pathname.startsWith('/dashboard/admin')) {
    const token = request.cookies.get('aems-token')?.value
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    try {
      const { payload } = await jwtVerify(token, secret)
      if (payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/auth/login', request.url))
      }
    } catch {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
