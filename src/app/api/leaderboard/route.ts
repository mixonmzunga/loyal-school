import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch leaderboard (top users by points)
export async function GET(request: NextRequest) {
  try {
    const users = await db.user.findMany({
      where: {
        role: 'user',
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        points: true,
        streak: true,
        level: true,
        badges: true,
        _count: {
          select: {
            enrollments: true,
            certificates: true,
          },
        },
      },
      orderBy: [
        { points: 'desc' },
        { level: 'desc' },
      ],
      take: 50,
    });

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      id: user.id,
      name: user.name || 'Anonymous',
      email: user.email,
      avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || user.email}`,
      points: user.points,
      streak: user.streak,
      level: user.level,
      badges: user.badges ? JSON.parse(user.badges) : [],
      coursesCompleted: user._count.certificates,
      coursesEnrolled: user._count.enrollments,
    }));

    return NextResponse.json({ leaderboard });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}
