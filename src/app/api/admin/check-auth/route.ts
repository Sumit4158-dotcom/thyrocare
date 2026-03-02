import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'No user ID provided' },
        { status: 401 }
      );
    }

    // In a real app, you might want to verify with database
    // For now, just return success
    return NextResponse.json({
      success: true,
      authenticated: true
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Auth check failed' },
      { status: 500 }
    );
  }
}
