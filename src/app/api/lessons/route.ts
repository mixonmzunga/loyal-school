import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch lessons (filtered by module or course)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const moduleId = searchParams.get('moduleId');
    const courseId = searchParams.get('courseId');

    const whereClause: any = {};
    
    if (moduleId) {
      whereClause.moduleId = moduleId;
    } else if (courseId) {
      whereClause.module = { courseId };
    }

    const lessons = await db.lesson.findMany({
      where: whereClause,
      include: {
        module: {
          select: {
            id: true,
            title: true,
            courseId: true,
            course: {
              select: {
                id: true,
                title: true,
              },
            },
          },
        },
      },
      orderBy: [
        { order: 'asc' },
      ],
    });

    const lessonsWithDetails = lessons.map(lesson => ({
      id: lesson.id,
      title: lesson.title,
      description: lesson.description,
      duration: lesson.duration,
      type: lesson.type,
      order: lesson.order,
      videoUrl: lesson.videoUrl,
      moduleId: lesson.moduleId,
      moduleTitle: lesson.module.title,
      courseId: lesson.module.courseId,
      courseTitle: lesson.module.course.title,
      createdAt: lesson.createdAt.toISOString().split('T')[0],
    }));

    return NextResponse.json({ lessons: lessonsWithDetails });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    return NextResponse.json({ error: 'Failed to fetch lessons' }, { status: 500 });
  }
}

// POST - Create a new lesson
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { moduleId, title, description, duration, type, videoUrl, order } = body;

    if (!moduleId || !title) {
      return NextResponse.json({ error: 'Module ID and title are required' }, { status: 400 });
    }

    // Get the highest order for the module
    const existingLessons = await db.lesson.findMany({
      where: { moduleId },
      orderBy: { order: 'desc' },
      take: 1,
    });

    const lessonOrder = order ?? (existingLessons.length > 0 ? existingLessons[0].order + 1 : 1);

    const lesson = await db.lesson.create({
      data: {
        moduleId,
        title,
        description: description || '',
        duration: duration || '0:00',
        type: type || 'video',
        videoUrl: videoUrl || null,
        order: lessonOrder,
      },
    });

    return NextResponse.json({ 
      lesson: {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        duration: lesson.duration,
        type: lesson.type,
        order: lesson.order,
        videoUrl: lesson.videoUrl,
        createdAt: lesson.createdAt.toISOString().split('T')[0],
      },
      success: true 
    });
  } catch (error) {
    console.error('Error creating lesson:', error);
    return NextResponse.json({ error: 'Failed to create lesson' }, { status: 500 });
  }
}
