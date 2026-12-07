import { NextResponse } from 'next/server';

export function middleware(request) {
  const isAdminPage = request.nextUrl.pathname.startsWith('/admin');
  
  if (isAdminPage) {
    const session = request.cookies.get('admin_session');
    
    // If no session cookie, redirect to /loginadmin
    if (!session || session.value !== 'true') {
      return NextResponse.redirect(new URL('/loginadmin', request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
