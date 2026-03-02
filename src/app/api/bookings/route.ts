import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/db';
import { Booking } from '@/types/booking';

export async function GET(request: Request) {
  let connection;
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const mobile = searchParams.get('mobile');

    const offset = (page - 1) * limit;

    connection = await getConnection();

    let query = 'SELECT * FROM bookings WHERE 1=1';
    const params: any[] = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (mobile) {
      query += ' AND mobile LIKE ?';
      params.push(`%${mobile}%`);
    }

    // Get total count
    const [countResult] = await connection.execute(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'),
      params
    );
    const total = (countResult as any[])[0].total;

    // Get paginated results
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await connection.execute(query, params);
    const bookings = rows as Booking[];

    return NextResponse.json({
      success: true,
      data: bookings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch bookings' },
      { status: 500 }
    );
  } finally {
    if (connection) connection.release();
  }
}
