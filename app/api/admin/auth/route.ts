import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    // Get credentials from environment variables
    const adminUsername = process.env.ADMIN_USERNAME || 'priyanshu';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Prv@2004';

    // Verify credentials
    if (username === adminUsername && password === adminPassword) {
      // In production, use JWT or proper session management
      const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');
      
      return NextResponse.json(
        { success: true, token },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    );
  }
}
