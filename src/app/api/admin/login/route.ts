import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      return NextResponse.json(
        { success: false, error: 'Invalid request format' },
        { status: 400 }
      );
    }

    const { username, password } = body || {};

    console.log('Login attempt for username:', username);
    console.log('Password entered:', password); // BE CAREFUL - remove in production

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Username and password required' },
        { status: 400 }
      );
    }

    // Database connection
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'test',
      connectTimeout: 10000,
    });

    console.log('Database connected');

    // Fetch admin user
    const [rows] = await connection.execute(
      'SELECT * FROM admin_users WHERE username = ?',
      [username]
    );

    await connection.end();

    const users = rows as any[];
    
    if (users.length === 0) {
      console.log('User not found');
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const user = users[0];
    console.log('User found:', { id: user.id, username: user.username });
    console.log('Stored password hash:', user.password);

    // Try both bcrypt compare and direct compare for debugging
    let isValid = false;
    
    // Method 1: bcrypt compare
    try {
      isValid = await bcrypt.compare(password, user.password);
      console.log('bcrypt compare result:', isValid);
    } catch (bcryptError) {
      console.error('bcrypt compare error:', bcryptError);
    }
    
    // Method 2: Direct string compare (for plain text passwords)
    if (!isValid && password === user.password) {
      console.log('Direct string match found!');
      isValid = true;
    }

    if (!isValid) {
      console.log('Password invalid for user:', username);
      
      // Extra debug: Check password length
      console.log('Password length:', password.length);
      console.log('Stored password length:', user.password.length);
      
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Update last login (optional)
    try {
      const updateConnection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'test'
      });
      
      await updateConnection.execute(
        'UPDATE admin_users SET last_login = NOW() WHERE id = ?',
        [user.id]
      );
      
      await updateConnection.end();
    } catch (updateError) {
      console.warn('Failed to update last login:', updateError);
    }

    console.log('Login successful for:', username);

    // Return user data without JWT token
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Login failed' },
      { status: 500 }
    );
  }
}
