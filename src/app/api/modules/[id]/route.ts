import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch single module with lessons
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const moduleData = await db.module.findUnique({
      where: { id },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
        },
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    if (!moduleData) {
      return NextResponse.json({ error: 'Module not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      module: {
        id: moduleData.id,
        title: moduleData.title,
        description: moduleData.description,
        order: moduleData.order,
        courseId: moduleData.courseId,
        courseTitle: moduleData.course.title,
        lessons: moduleData.lessons.map(lesson => ({
          id: lesson.id,
          title: lesson.title,
          description: lesson.description,
          duration: lesson.duration,
          type: lesson.type,
          order: lesson.order,
          videoUrl: lesson.videoUrl,
          createdAt: lesson.createdAt.toISOString().split('T')[0],
        })),
        createdAt: moduleData.createdAt.toISOString().split('T')[0],
      }
    });
  } catch (error) {
    console.error('Error fetching module:', error);
    return NextResponse.json({ error: 'Failed to fetch module' }, { status: 500 });
  }
}

// PATCH - Update module
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, order } = body;

    const updateData: Record<string, unknown> = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (order !== undefined) updateData.order = order;

    const updatedModule = await db.module.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ 
      module: {
        id: updatedModule.id,
        title: updatedModule.title,
        description: updatedModule.description,
        order: updatedModule.order,
      },
      success: true 
    });
  } catch (error) {
    console.error('Error updating module:', error);
    return NextResponse.json({ error: 'Failed to update module' }, { status: 500 });
  }
}

// DELETE - Delete module and all its lessons
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Delete all lessons in the module first (cascade should handle this, but being explicit)
    await db.lesson.deleteMany({
      where: { moduleId: id },
    });

    // Delete the module
    await db.module.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting module:', error);
    return NextResponse.json({ error: 'Failed to delete module' }, { status: 500 });
  }
}
