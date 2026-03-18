import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Courses API - GET fetches courses, POST creates new course
// Updated: Force recompile after Prisma client regeneration
// GET - Fetch all courses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const userId = searchParams.get('userId');

    const whereClause: any = {};
    
    if (status && status !== 'all') {
      whereClause.status = status;
    }
    
    if (category && category !== 'All') {
      whereClause.category = category;
    }

    const courses = await db.course.findMany({
      where: whereClause,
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
      orderBy: { createdAt: 'desc' },
    });

    // If userId is provided, check enrollment status
    if (userId) {
      const enrollments = await db.enrollment.findMany({
        where: { userId },
        select: { courseId: true, progress: true },
      });
      
      const enrollmentMap = new Map(enrollments.map(e => [e.courseId, e.progress]));
      
      const coursesWithEnrollment = courses.map(course => ({
        ...course,
        enrolled: enrollmentMap.has(course.id),
        progress: enrollmentMap.get(course.id) || 0,
        studentCount: course._count.enrollments,
      }));
      
      return NextResponse.json({ courses: coursesWithEnrollment });
    }

    const coursesWithCount = courses.map(course => ({
      ...course,
      studentCount: course._count.enrollments,
    }));

    return NextResponse.json({ courses: coursesWithCount });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}

// POST - Create a new course
export async function POST(request: NextRequest) {
  try {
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
      skills,
      status 
    } = body;

    const course = await db.course.create({
      data: {
        title,
        description: description || '',
        instructor,
        price: parseFloat(price) || 0,
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        image: image || null,
        category: category || 'Development',
        duration: duration || '0h 00m',
        level: level || 'Beginner',
        status: status || 'draft',
      },
    });

    // Add skills if provided
    if (skills && Array.isArray(skills) && skills.length > 0) {
      await db.courseSkill.createMany({
        data: skills.map((skill: string) => ({
          courseId: course.id,
          name: skill,
          category: 'General',
        })),
      });
    }

    // Fetch the course with skills
    const courseWithSkills = await db.course.findUnique({
      where: { id: course.id },
      include: { skills: true },
    });

    return NextResponse.json({ course: courseWithSkills, success: true });
  } catch (error) {
    console.error('Error creating course:', error);
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 });
  }
}
