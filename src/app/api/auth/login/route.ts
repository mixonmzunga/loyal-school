import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password, role } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Admin login - check hardcoded credentials
    if (role === 'admin') {
      if (password === '123456') {
        return NextResponse.json({
          success: true,
          user: {
            id: 'admin-1',
            name: 'Super Admin',
            email: 'admin@loyalschool.com',
            role: 'Platform Administrator',
            userRole: 'admin',
            avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Admin',
            points: 0,
            streak: 0,
            level: 1,
            badges: ['Administrator'],
          },
        });
      }
      return NextResponse.json(
        { success: false, error: 'Invalid admin credentials' },
        { status: 401 }
      );
    }

    // Student login - check database
    const user = await db.user.findFirst({
      where: {
        OR: [
          { email: username },
          { name: username },
        ],
        role: 'user',
      },
      include: {
        enrollments: {
          include: {
            course: true,
          },
        },
        skills: true,
        certificates: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 401 }
      );
    }

    // Check password (stored as plain text for simplicity - in production use bcrypt)
    if (user.password !== password) {
      return NextResponse.json(
        { success: false, error: 'Invalid password' },
        { status: 401 }
      );
    }

    // Return user data
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name || 'Student',
        email: user.email,
        role: 'Student',
        userRole: 'user',
        avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || user.email}`,
        points: user.points,
        streak: user.streak,
        level: user.level,
        badges: user.badges ? JSON.parse(user.badges) : [],
        courses: user.enrollments.length,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
