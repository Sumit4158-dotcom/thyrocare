import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    console.log('Save request received:', data.siteInfo);

    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'test'
    });

    await connection.beginTransaction();

    try {
      // Check if site_info exists
      const [existing] = await connection.execute('SELECT COUNT(*) as count FROM site_info');
      const count = (existing as any[])[0].count;
      
      if (count === 0) {
        // Insert if not exists
        await connection.execute(
          'INSERT INTO site_info (id, phone, whatsappNumber, logoUrl, copyright) VALUES (1, ?, ?, ?, ?)',
          [data.siteInfo.phone, data.siteInfo.whatsappNumber, data.siteInfo.logoUrl, data.siteInfo.copyright]
        );
      } else {
        // Update existing
        await connection.execute(
          'UPDATE site_info SET phone = ?, whatsappNumber = ?, logoUrl = ?, copyright = ? WHERE id = 1',
          [data.siteInfo.phone, data.siteInfo.whatsappNumber, data.siteInfo.logoUrl, data.siteInfo.copyright]
        );
      }

      // Clear and insert banners
      await connection.execute('DELETE FROM banners');
      for (let i = 0; i < data.banners.length; i++) {
        const banner = data.banners[i];
        await connection.execute(
          'INSERT INTO banners (url, alt, sort_order) VALUES (?, ?, ?)',
          [banner.url, banner.alt, i]
        );
      }

      // Clear and insert packages
      await connection.execute('DELETE FROM packages');
      for (let i = 0; i < data.packages.length; i++) {
        const pkg = data.packages[i];
        await connection.execute(
          `INSERT INTO packages (id, name, image, testCount, description, bookedCount, oldPrice, newPrice, offer, sort_order) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [pkg.id, pkg.name, pkg.image, pkg.testCount, pkg.description, pkg.bookedCount, pkg.oldPrice, pkg.newPrice, pkg.offer, i]
        );
      }

      // Clear and insert testimonials
      await connection.execute('DELETE FROM testimonials');
      for (let i = 0; i < data.testimonials.length; i++) {
        const t = data.testimonials[i];
        await connection.execute(
          'INSERT INTO testimonials (name, feedback, rating, image, sort_order) VALUES (?, ?, ?, ?, ?)',
          [t.name, t.feedback, t.rating, t.image || null, i]
        );
      }

      // Clear and insert why choose us
      await connection.execute('DELETE FROM why_choose_us');
      for (let i = 0; i < data.whyChooseUs.length; i++) {
        const w = data.whyChooseUs[i];
        await connection.execute(
          'INSERT INTO why_choose_us (title, description, icon, sort_order) VALUES (?, ?, ?, ?)',
          [w.title, w.description, w.icon, i]
        );
      }

      await connection.commit();
      await connection.end();

      console.log('Data saved successfully');

      return NextResponse.json(
        { success: true, message: 'Data saved successfully' },
        {
          headers: {
            'Cache-Control': 'no-store, no-cache, must-revalidate',
            'Pragma': 'no-cache'
          }
        }
      );
    } catch (error) {
      await connection.rollback();
      await connection.end();
      throw error;
    }
  } catch (error) {
    console.error('Save error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
