import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch all modules for a course
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');

    if (!courseId) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 });
    }

    const modules = await db.module.findMany({
      where: { courseId },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
        },
        _count: {
          select: { lessons: true },
        },
      },
      orderBy: { order: 'asc' },
    });

    const modulesWithStats = modules.map(mod => ({
      id: mod.id,
      title: mod.title,
      description: mod.description,
      order: mod.order,
      createdAt: mod.createdAt.toISOString().split('T')[0],
      updatedAt: mod.updatedAt.toISOString().split('T')[0],
      lessonsCount: mod._count.lessons,
      lessons: mod.lessons.map(lesson => ({
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        duration: lesson.duration,
        type: lesson.type,
        order: lesson.order,
        videoUrl: lesson.videoUrl,
        createdAt: lesson.createdAt.toISOString().split('T')[0],
      })),
    }));

    return NextResponse.json({ modules: modulesWithStats });
  } catch (error) {
    console.error('Error fetching modules:', error);
    return NextResponse.json({ error: 'Failed to fetch modules' }, { status: 500 });
  }
}

// POST - Create a new module
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { courseId, title, description, order } = body;

    if (!courseId || !title) {
      return NextResponse.json({ error: 'Course ID and title are required' }, { status: 400 });
    }

    // Get the highest order for the course
    const existingModules = await db.module.findMany({
      where: { courseId },
      orderBy: { order: 'desc' },
      take: 1,
    });

    const moduleOrder = order ?? (existingModules.length > 0 ? existingModules[0].order + 1 : 1);

    const newModule = await db.module.create({
      data: {
        courseId,
        title,
        description: description || '',
        order: moduleOrder,
      },
    });

    return NextResponse.json({ 
      module: {
        id: newModule.id,
        title: newModule.title,
        description: newModule.description,
        order: newModule.order,
        createdAt: newModule.createdAt.toISOString().split('T')[0],
      },
      success: true 
    });
  } catch (error) {
    console.error('Error creating module:', error);
    return NextResponse.json({ error: 'Failed to create module' }, { status: 500 });
  }
}
