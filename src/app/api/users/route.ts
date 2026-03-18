import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Users API - GET fetches users, POST creates new user
// GET - Fetch all users (students by default)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role') || 'user';
    const search = searchParams.get('search');

    const whereClause: any = { role };
    
    if (search) {
      whereClause.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }

    const users = await db.user.findMany({
      where: whereClause,
      include: {
        enrollments: {
          include: {
            course: {
              select: {
                id: true,
                title: true,
                category: true,
                image: true,
              },
            },
          },
        },
        certificates: {
          select: {
            id: true,
            courseId: true,
            issuedAt: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            certificates: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Calculate progress for each user
    const usersWithProgress = users.map(user => {
      const totalProgress = user.enrollments.reduce((sum, e) => sum + e.progress, 0);
      const avgProgress = user.enrollments.length > 0 
        ? Math.round(totalProgress / user.enrollments.length) 
        : 0;

      return {
        id: user.id,
        name: user.name || 'Unknown',
        email: user.email,
        avatar: user.avatar,
        points: user.points,
        streak: user.streak,
        level: user.level,
        badges: user.badges ? JSON.parse(user.badges) : [],
        coursesEnrolled: user._count.enrollments,
        certificatesEarned: user._count.certificates,
        averageProgress: avgProgress,
        joinDate: user.createdAt.toISOString().split('T')[0],
        enrolledCourses: user.enrollments.map(e => ({
          id: e.course.id,
          title: e.course.title,
          category: e.course.category,
          image: e.course.image,
          progress: e.progress,
        })),
      };
    });

    return NextResponse.json({ users: usersWithProgress });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

// POST - Create a new user/student
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, role = 'user', avatar } = body;

    // Check if email already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
    }

    const user = await db.user.create({
      data: {
        name,
        email,
        password: password || 'password123',
        role,
        avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      },
    });

    return NextResponse.json({ 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        points: user.points,
        streak: user.streak,
        level: user.level,
        joinDate: user.createdAt.toISOString().split('T')[0],
      },
      success: true 
    });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
