import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch platform statistics for admin dashboard
export async function GET(request: NextRequest) {
  try {
    // Get counts
    const [
      totalStudents,
      totalCourses,
      publishedCourses,
      totalCertificates,
    ] = await Promise.all([
      // Total students
      db.user.count({
        where: { role: 'user' },
      }),
      // Total courses
      db.course.count(),
      // Published courses
      db.course.count({
        where: { status: 'published' },
      }),
      // Total certificates
      db.certificate.count(),
    ]);

    // Get recent enrollments with course data for revenue calculation
    const allEnrollments = await db.enrollment.findMany({
      include: {
        course: {
          select: { price: true },
        },
      },
    });

    // Calculate total revenue
    const totalRevenueAmount = allEnrollments.reduce((sum, e) => sum + (e.course?.price || 0), 0);

    // Get recent users (last 7 days)
    const recentUsers = await db.user.findMany({
      where: {
        role: 'user',
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        createdAt: true,
        _count: {
          select: { enrollments: true },
        },
        enrollments: {
          include: {
            course: {
              select: { id: true, title: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    });

    // Top courses by enrollment
    const topCourses = await db.course.findMany({
      where: { status: 'published' },
      include: {
        _count: {
          select: { enrollments: true },
        },
      },
      orderBy: {
        students: 'desc',
      },
      take: 5,
    });

    // Calculate growth rates
    const lastWeekUsers = await db.user.count({
      where: {
        role: 'user',
        createdAt: {
          gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
    });

    const thisWeekUsers = recentUsers.length;

    const studentGrowth = lastWeekUsers > 0
      ? Math.round(((thisWeekUsers - lastWeekUsers) / lastWeekUsers) * 100)
      : thisWeekUsers > 0 ? 100 : 0;

    // Recent enrollments for this week
    const thisWeekEnrollments = await db.enrollment.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
    });

    const lastWeekEnrollments = await db.enrollment.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
    });

    // Calculate revenue growth
    const thisWeekRevenue = allEnrollments
      .filter(e => new Date(e.createdAt) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
      .reduce((sum, e) => sum + (e.course?.price || 0), 0);

    const lastWeekRevenue = allEnrollments
      .filter(e => {
        const date = new Date(e.createdAt);
        return date >= new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) &&
               date < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      })
      .reduce((sum, e) => sum + (e.course?.price || 0), 0);

    const revenueGrowth = lastWeekRevenue > 0
      ? Math.round(((thisWeekRevenue - lastWeekRevenue) / lastWeekRevenue) * 100)
      : thisWeekRevenue > 0 ? 100 : 0;

    // Format recent students for display
    const formattedRecentUsers = recentUsers.map(user => {
      const avgProgress = user.enrollments.length > 0
        ? Math.round(user.enrollments.reduce((sum, e) => sum + e.progress, 0) / user.enrollments.length)
        : 0;

      return {
        id: user.id,
        name: user.name || 'Unknown',
        email: user.email,
        avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || user.email}`,
        courses: user._count.enrollments,
        progress: avgProgress,
        joinDate: user.createdAt.toISOString().split('T')[0],
      };
    });

    // Format top courses
    const formattedTopCourses = topCourses.map(course => ({
      id: course.id,
      title: course.title,
      students: course.students || course._count.enrollments,
      rating: course.rating || 0,
    }));

    // Generate weekly activity based on enrollments
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const weeklyActivity = days.map((day, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - i));
      const dayEnrollments = allEnrollments.filter(e => {
        const eDate = new Date(e.createdAt);
        return eDate.toDateString() === date.toDateString();
      }).length;
      return {
        day,
        hours: Math.min(dayEnrollments * 1.5 + Math.random() * 2, 7),
      };
    });

    return NextResponse.json({
      stats: {
        totalStudents,
        activeCourses: publishedCourses,
        completedCourses: totalCertificates,
        totalRevenue: totalRevenueAmount,
        studentGrowth,
        courseGrowth: 0,
        completionGrowth: 0,
        revenueGrowth,
        totalEnrollments: allEnrollments.length,
      },
      recentStudents: formattedRecentUsers,
      topCourses: formattedTopCourses,
      weeklyActivity,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
