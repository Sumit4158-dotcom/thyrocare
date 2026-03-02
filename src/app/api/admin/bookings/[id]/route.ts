import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/db';
import { Booking } from '@/types/booking';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  let connection;
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid booking ID' },
        { status: 400 }
      );
    }

    connection = await getConnection();

    const [rows] = await connection.execute(
      'SELECT * FROM bookings WHERE id = ?',
      [id]
    );

    const bookings = rows as Booking[];
    
    if (bookings.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: bookings[0]
    });

  } catch (error) {
    console.error('Fetch booking error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch booking' },
      { status: 500 }
    );
  } finally {
    if (connection) connection.release();
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  let connection;
  try {
    const id = parseInt(params.id);
    const body = await request.json();
    
    if (isNaN(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid booking ID' },
        { status: 400 }
      );
    }

    // Allowed fields to update
    const allowedFields = ['status', 'remark'];
    const updates: string[] = [];
    const values: any[] = [];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates.push(`${field} = ?`);
        values.push(body[field]);
      }
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    values.push(id);
    connection = await getConnection();

    const [result] = await connection.execute(
      `UPDATE bookings SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    const updateResult = result as any;

    if (updateResult.affectedRows === 0) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Fetch updated booking
    const [rows] = await connection.execute(
      'SELECT * FROM bookings WHERE id = ?',
      [id]
    );

    const bookings = rows as Booking[];

    return NextResponse.json({
      success: true,
      message: 'Booking updated successfully',
      data: bookings[0]
    });

  } catch (error) {
    console.error('Update booking error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to update booking' },
      { status: 500 }
    );
  } finally {
    if (connection) connection.release();
  }
}
