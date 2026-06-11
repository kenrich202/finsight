import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('gmail_access_token')?.value;
    const refreshToken = cookieStore.get('gmail_refresh_token')?.value;
    return NextResponse.json({ authenticated: !!(token || refreshToken) });
  } catch (error) {
    return NextResponse.json({ authenticated: false });
  }
}
