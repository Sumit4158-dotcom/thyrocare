import { NextResponse } from 'next/server';
import { getConnection } from '@/lib/db';
import { Booking } from '@/types/booking';

export async function POST(request: Request) {
  let connection;
  try {
    const body = await request.json();
    
    // Validate required fields
    const { package: pkg, persons, mobile, address, pincode, appointment_date, appointment_time } = body;
    
    if (!pkg || !persons || !mobile || !address || !pincode || !appointment_date || !appointment_time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate mobile number
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, error: 'Invalid mobile number' },
        { status: 400 }
      );
    }

    // Get database connection
    connection = await getConnection();

    // Insert booking
    const [result] = await connection.execute(
      `INSERT INTO bookings (
        package, persons, mobile, email, address, pincode, 
        appointment_date, appointment_time, report_type, remark, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [
        pkg,
        parseInt(persons),
        mobile,
        body.email || null,
        address,
        pincode,
        appointment_date,
        appointment_time,
        body.report_type || null,
        body.remark || null
      ]
    );

    const insertResult = result as any;

    // Fetch the created booking
    const [rows] = await connection.execute(
      'SELECT * FROM bookings WHERE id = ?',
      [insertResult.insertId]
    );

    const bookings = rows as any[];
    const createdBooking = bookings[0] as Booking;

    return NextResponse.json({
      success: true,
      message: 'Booking created successfully',
      data: createdBooking
    }, { status: 201 });

  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to create booking' },
      { status: 500 }
    );
  } finally {
    if (connection) connection.release();
  }
}
