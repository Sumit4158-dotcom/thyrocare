import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

export async function GET(request: Request) {
  try {
    // Get timestamp from URL for cache busting
    const { searchParams } = new URL(request.url);
    const timestamp = searchParams.get('t');
    
    console.log('Data fetch requested at:', new Date().toISOString(), 'cache-bust:', timestamp);

    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'test'
    });

    // Fetch all data
    const [siteInfoRows] = await connection.execute('SELECT * FROM site_info LIMIT 1');
    const [bannerRows] = await connection.execute('SELECT * FROM banners ORDER BY sort_order');
    const [packageRows] = await connection.execute('SELECT * FROM packages ORDER BY sort_order');
    const [testimonialRows] = await connection.execute('SELECT * FROM testimonials ORDER BY sort_order');
    const [whyRows] = await connection.execute('SELECT * FROM why_choose_us ORDER BY sort_order');

    await connection.end();

    // Ensure siteInfo has default values if empty
    let siteInfo = Array.isArray(siteInfoRows) && siteInfoRows.length > 0 
      ? siteInfoRows[0] 
      : {
          phone: '+91 80100 23023',
          whatsappNumber: '918010023023',
          logoUrl: '',
          copyright: '© 2024 Book My Test. All rights reserved.'
        };

    const data = {
      siteInfo,
      banners: bannerRows || [],
      packages: packageRows || [],
      testimonials: testimonialRows || [],
      whyChooseUs: whyRows || []
    };

    console.log('Sending data - phone:', data.siteInfo.phone, 'whatsapp:', data.siteInfo.whatsappNumber);

    // Return with no-cache headers
    return NextResponse.json(
      { success: true, data, timestamp: Date.now() },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0',
          'Surrogate-Control': 'no-store'
        }
      }
    );
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
