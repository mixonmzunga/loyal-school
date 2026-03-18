import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch a single course by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const course = await db.course.findUnique({
      where: { id },
      include: {
        modules: {
          include: {
            lessons: {
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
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

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json({
      course: {
        ...course,
        studentCount: course._count.enrollments,
      },
    });
  } catch (error) {
    console.error('Error fetching course:', error);
    return NextResponse.json({ error: 'Failed to fetch course' }, { status: 500 });
  }
}

// PATCH - Update a course
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const {
      title,
      description,
      instructor,
      price,
      originalPrice,
      image,
      category,
      duration,
      level,
      status,
      skills,
      modules,
    } = body;

    // Update course basic info
    const course = await db.course.update({
      where: { id },
      data: {
        title,
        description,
        instructor,
        price: price !== undefined ? parseFloat(price) : undefined,
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        image,
        category,
        duration,
        level,
        status,
      },
    });

    // Update skills if provided
    if (skills && Array.isArray(skills)) {
      // Delete existing skills
      await db.courseSkill.deleteMany({
        where: { courseId: id },
      });

      // Create new skills
      if (skills.length > 0) {
        await db.courseSkill.createMany({
          data: skills.map((skill: string) => ({
            courseId: id,
            name: skill,
            category: 'General',
          })),
        });
      }
    }

    // Update modules and lessons if provided
    if (modules && Array.isArray(modules)) {
      // Get existing modules
      const existingModules = await db.module.findMany({
        where: { courseId: id },
        include: { lessons: true },
      });

      const existingModuleIds = existingModules.map(m => m.id);
      const newModuleIds = modules.filter((m: any) => m.id).map((m: any) => m.id);

      // Delete modules that are no longer in the list
      const modulesToDelete = existingModuleIds.filter(id => !newModuleIds.includes(id));
      if (modulesToDelete.length > 0) {
        await db.module.deleteMany({
          where: { id: { in: modulesToDelete } },
        });
      }

      // Update or create modules
      for (let i = 0; i < modules.length; i++) {
        const moduleData = modules[i];
        
        if (moduleData.id && existingModuleIds.includes(moduleData.id)) {
          // Update existing module
          await db.module.update({
            where: { id: moduleData.id },
            data: {
              title: moduleData.title,
              description: moduleData.description,
              order: i,
            },
          });

          // Update lessons
          if (moduleData.lessons && Array.isArray(moduleData.lessons)) {
            const existingLessons = await db.lesson.findMany({
              where: { moduleId: moduleData.id },
            });
            
            const existingLessonIds = existingLessons.map(l => l.id);
            const newLessonIds = moduleData.lessons.filter((l: any) => l.id).map((l: any) => l.id);

            // Delete lessons that are no longer in the list
            const lessonsToDelete = existingLessonIds.filter(id => !newLessonIds.includes(id));
            if (lessonsToDelete.length > 0) {
              await db.lesson.deleteMany({
                where: { id: { in: lessonsToDelete } },
              });
            }

            // Update or create lessons
            for (let j = 0; j < moduleData.lessons.length; j++) {
              const lessonData = moduleData.lessons[j];
              
              if (lessonData.id && existingLessonIds.includes(lessonData.id)) {
                await db.lesson.update({
                  where: { id: lessonData.id },
                  data: {
                    title: lessonData.title,
                    description: lessonData.description,
                    duration: lessonData.duration,
                    videoUrl: lessonData.videoUrl,
                    type: lessonData.type,
                    order: j,
                  },
                });
              } else {
                await db.lesson.create({
                  data: {
                    moduleId: moduleData.id,
                    title: lessonData.title,
                    description: lessonData.description || '',
                    duration: lessonData.duration || '0:00',
                    videoUrl: lessonData.videoUrl,
                    type: lessonData.type || 'video',
                    order: j,
                  },
                });
              }
            }
          }
        } else {
          // Create new module
          const newModule = await db.module.create({
            data: {
              courseId: id,
              title: moduleData.title,
              description: moduleData.description || '',
              order: i,
            },
          });

          // Create lessons for new module
          if (moduleData.lessons && Array.isArray(moduleData.lessons)) {
            for (let j = 0; j < moduleData.lessons.length; j++) {
              const lessonData = moduleData.lessons[j];
              await db.lesson.create({
                data: {
                  moduleId: newModule.id,
                  title: lessonData.title,
                  description: lessonData.description || '',
                  duration: lessonData.duration || '0:00',
                  videoUrl: lessonData.videoUrl,
                  type: lessonData.type || 'video',
                  order: j,
                },
              });
            }
          }
        }
      }
    }

    // Fetch the updated course with all relations
    const updatedCourse = await db.course.findUnique({
      where: { id },
      include: {
        modules: {
          include: {
            lessons: {
              orderBy: { order: 'asc' },
            },
          },
          orderBy: { order: 'asc' },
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

    return NextResponse.json({
      course: {
        ...updatedCourse,
        studentCount: updatedCourse?._count.enrollments || 0,
      },
      success: true,
    });
  } catch (error) {
    console.error('Error updating course:', error);
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 });
  }
}

// DELETE - Delete a course
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db.course.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting course:', error);
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 });
  }
}
