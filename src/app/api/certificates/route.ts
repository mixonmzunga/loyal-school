import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Fetch certificates (optionally filtered by user)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const whereClause: any = {};
    if (userId) {
      whereClause.userId = userId;
    }

    const certificates = await db.certificate.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
            instructor: true,
            category: true,
            image: true,
          },
        },
      },
      orderBy: { issuedAt: 'desc' },
    });

    const formattedCertificates = certificates.map((cert) => ({
      id: cert.id,
      certificateId: cert.certificateId,
      issuedAt: cert.issuedAt.toISOString(),
      user: {
        id: cert.user.id,
        name: cert.user.name || 'Anonymous',
        email: cert.user.email,
        avatar: cert.user.avatar,
      },
      course: {
        id: cert.course.id,
        title: cert.course.title,
        instructor: cert.course.instructor,
        category: cert.course.category,
        image: cert.course.image,
      },
    }));

    return NextResponse.json({ certificates: formattedCertificates });
  } catch (error) {
    console.error('Error fetching certificates:', error);
    return NextResponse.json({ error: 'Failed to fetch certificates' }, { status: 500 });
  }
}
