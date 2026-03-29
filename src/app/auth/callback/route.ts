import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // In production: exchange code for session using Supabase
  // For demo: just redirect to dashboard
  return NextResponse.redirect(new URL('/dashboard', request.url));
}
