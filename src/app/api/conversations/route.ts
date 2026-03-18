import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Get all conversations for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const userRole = searchParams.get('userRole');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }

    // Get conversations where user is a participant
    const conversations = await db.conversation.findMany({
      where: {
        OR: [
          { participant1: userId },
          { participant2: userId },
        ]
      },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    // Get participant details
    const participantIds = conversations.flatMap(c => [c.participant1, c.participant2]).filter(id => id !== userId);
    
    // Also get admin IDs for students to start new conversations
    const admins = await db.user.findMany({
      where: { role: 'admin' },
      select: { id: true, name: true, email: true, avatar: true, role: true }
    });

    const participants = await db.user.findMany({
      where: { id: { in: participantIds } },
      select: { id: true, name: true, email: true, avatar: true, role: true }
    });

    const participantMap = new Map(participants.map(p => [p.id, p]));

    // Calculate unread counts for each conversation
    const conversationsWithUnread = await Promise.all(
      conversations.map(async (c) => {
        const otherParticipantId = c.participant1 === userId ? c.participant2 : c.participant1;
        const otherParticipant = participantMap.get(otherParticipantId);
        
        // Count unread messages not sent by current user
        const unreadCount = await db.message.count({
          where: {
            conversationId: c.id,
            senderId: { not: userId },
            isRead: false,
          }
        });

        return {
          ...c,
          otherParticipant,
          unreadCount,
        };
      })
    );

    return NextResponse.json({
      success: true,
      conversations: conversationsWithUnread,
      admins: userRole === 'user' ? admins : undefined, // Include admins for students
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get conversations' },
      { status: 500 }
    );
  }
}

// Create a new conversation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { participant1, participant2 } = body;

    if (!participant1 || !participant2) {
      return NextResponse.json(
        { success: false, error: 'Both participants are required' },
        { status: 400 }
      );
    }

    // Sort participant IDs to ensure consistent ordering
    const sortedParticipants = [participant1, participant2].sort();

    // Check if conversation already exists
    const existingConversation = await db.conversation.findFirst({
      where: {
        participant1: sortedParticipants[0],
        participant2: sortedParticipants[1],
      }
    });

    if (existingConversation) {
      // Get the other participant's details
      const otherParticipantId = existingConversation.participant1 === participant1 
        ? existingConversation.participant2 
        : existingConversation.participant1;
      
      const otherParticipant = await db.user.findUnique({
        where: { id: otherParticipantId },
        select: { id: true, name: true, email: true, avatar: true, role: true }
      });

      return NextResponse.json({
        success: true,
        conversation: {
          ...existingConversation,
          otherParticipant,
        }
      });
    }

    // Create new conversation
    const conversation = await db.conversation.create({
      data: {
        participant1: sortedParticipants[0],
        participant2: sortedParticipants[1],
      }
    });

    // Get the other participant's details
    const otherParticipantId = conversation.participant1 === participant1 
      ? conversation.participant2 
      : conversation.participant1;
    
    const otherParticipant = await db.user.findUnique({
      where: { id: otherParticipantId },
      select: { id: true, name: true, email: true, avatar: true, role: true }
    });

    return NextResponse.json({
      success: true,
      conversation: {
        ...conversation,
        otherParticipant,
      }
    });
  } catch (error) {
    console.error('Create conversation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create conversation' },
      { status: 500 }
    );
  }
}
