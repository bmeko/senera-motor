import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  console.log('Params:', Object.fromEntries(request.nextUrl.searchParams));
  return NextResponse.next();
}
