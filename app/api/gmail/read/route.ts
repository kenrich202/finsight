import { NextRequest, NextResponse } from 'next/server';
import { getMessage, searchMessages } from '@/lib/gmail';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messageId, query, maxResults } = body;
    let { accessToken } = body;

    // Retrieve or refresh token
    const cookieStore = await cookies();
    if (!accessToken) {
      const { getValidAccessToken } = await import('@/lib/gmail');
      accessToken = await getValidAccessToken(cookieStore) || undefined;
    }

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Access token is required' },
        { status: 400 }
      );
    }

    let result;

    if (messageId) {
      // Read specific message
      result = await getMessage(accessToken, messageId);
    } else if (query) {
      // Search messages
      result = await searchMessages(accessToken, query, maxResults || 5);
    } else {
      return NextResponse.json(
        { error: 'Either messageId or query is required' },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Gmail API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to read Gmail' },
      { status: 500 }
    );
  }
}
