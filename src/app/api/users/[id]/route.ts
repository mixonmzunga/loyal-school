import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch single user by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const user = await db.user.findUnique({
      where: { id },
      include: {
        enrollments: {
          include: {
            course: {
              select: {
                id: true,
                title: true,
                category: true,
                image: true,
                instructor: true,
                duration: true,
                level: true,
              },
            },
          },
        },
        certificates: {
          include: {
            course: {
              select: {
                id: true,
                title: true,
                image: true,
              },
            },
          },
        },
        skills: true,
        _count: {
          select: {
            enrollments: true,
            certificates: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Calculate stats
    const totalProgress = user.enrollments.reduce((sum, e) => sum + e.progress, 0);
    const avgProgress = user.enrollments.length > 0 
      ? Math.round(totalProgress / user.enrollments.length) 
      : 0;
    const completedCourses = user.enrollments.filter(e => e.progress === 100).length;

    const userData = {
      id: user.id,
      name: user.name || 'Unknown',
      email: user.email,
      avatar: user.avatar,
      points: user.points,
      streak: user.streak,
      level: user.level,
      badges: user.badges ? JSON.parse(user.badges) : [],
      role: user.role,
      coursesEnrolled: user._count.enrollments,
      certificatesEarned: user._count.certificates,
      completedCourses,
      averageProgress: avgProgress,
      joinDate: user.createdAt.toISOString().split('T')[0],
      enrolledCourses: user.enrollments.map(e => ({
        id: e.course.id,
        title: e.course.title,
        category: e.course.category,
        image: e.course.image,
        instructor: e.course.instructor,
        duration: e.course.duration,
        level: e.course.level,
        progress: e.progress,
      })),
      certificates: user.certificates.map(c => ({
        id: c.id,
        courseId: c.courseId,
        courseTitle: c.course.title,
        courseImage: c.course.image,
        issuedAt: c.issuedAt.toISOString().split('T')[0],
      })),
      skills: user.skills,
    };

    return NextResponse.json({ user: userData });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PATCH - Update user
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, email, avatar, points, streak, level, role } = body;

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (avatar !== undefined) updateData.avatar = avatar;
    if (points !== undefined) updateData.points = points;
    if (streak !== undefined) updateData.streak = streak;
    if (level !== undefined) updateData.level = level;
    if (role !== undefined) updateData.role = role;

    const user = await db.user.update({
      where: { id },
      data: updateData,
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
      },
      success: true 
    });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// DELETE - Delete user
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db.user.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
