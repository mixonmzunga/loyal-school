'use client';

import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Send,
  Search,
  User,
  ChevronLeft,
  MoreVertical,
  Phone,
  Video,
  Paperclip,
  Image as ImageIcon,
  Smile,
  CheckCheck,
  Clock,
  Plus,
  X,
  Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useDashboardStore } from '@/store/dashboard-store';

interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

interface Conversation {
  id: string;
  participant1: string;
  participant2: string;
  createdAt: string;
  updatedAt: string;
  messages?: Message[];
  otherParticipant?: {
    id: string;
    name: string | null;
    email: string;
    avatar: string | null;
    role: string;
  };
  unreadCount?: number;
}

interface UserForChat {
  id: string;
  name: string | null;
  email: string;
  avatar: string | null;
  role: string;
}

interface MessagesPageProps {
  userRole?: 'admin' | 'user';
}

export function MessagesPage({ userRole }: MessagesPageProps) {
  const { user, admin, isAuthenticated, currentUserRole } = useDashboardStore();
  // Use the correct user based on role
  const currentUser = currentUserRole === 'admin' ? admin : user;
  const effectiveRole = userRole || currentUserRole || 'user';

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [availableUsers, setAvailableUsers] = useState<UserForChat[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const preselectedStudentRef = useRef<string | null>(null);

  useEffect(() => {
    // Always fetch if authenticated, even if user ID is not available yet
    if (isAuthenticated) {
      fetchConversations();
      // Set up polling for new messages
      const interval = setInterval(fetchConversations, 5000);
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, currentUser?.id]);

  // Check for preselected student on mount
  useEffect(() => {
    const preselectedStudentId = sessionStorage.getItem('messageStudentId');
    if (preselectedStudentId) {
      preselectedStudentRef.current = preselectedStudentId;
      sessionStorage.removeItem('messageStudentId');
    }
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation.id);
      // Mark messages as read when viewing
      markAsRead(selectedConversation.id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const userId = currentUser?.id;
      if (!userId) {
        setLoading(false);
        return;
      }

      const response = await fetch(`/api/conversations?userId=${userId}&userRole=${effectiveRole}`);
      const data = await response.json();
      if (data.success) {
        setConversations(data.conversations);
      }
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`/api/messages?conversationId=${conversationId}`);
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const markAsRead = async (conversationId: string) => {
    try {
      await fetch('/api/messages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          userId: currentUser?.id,
        }),
      });
    } catch (error) {
      console.error('Failed to mark messages as read:', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation || sending) return;

    setSending(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: selectedConversation.id,
          senderId: currentUser?.id,
          content: newMessage.trim(),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setMessages(prev => [...prev, data.message]);
        setNewMessage('');
        // Update conversation's last message
        setConversations(prev => prev.map(c =>
          c.id === selectedConversation.id
            ? { ...c, messages: [data.message] }
            : c
        ));
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setSending(false);
    }
  };

  const handleStartConversation = async (otherUserId: string) => {
    try {
      const response = await fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participant1: currentUser?.id,
          participant2: otherUserId,
        }),
      });

      const data = await response.json();
      if (data.success) {
        fetchConversations();
        setSelectedConversation(data.conversation);
        setShowNewChatModal(false);
        setShowMobileChat(true);
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  };

  const fetchAvailableUsers = async () => {
    setUsersLoading(true);
    try {
      // Admins fetch students, students fetch admins
      const role = effectiveRole === 'admin' ? 'user' : 'admin';
      const response = await fetch(`/api/users?role=${role}`);
      const data = await response.json();
      if (data.users) {
        setAvailableUsers(data.users);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setUsersLoading(false);
    }
  };

  // Handle preselected student from navigation (e.g., from Students page)
  useEffect(() => {
    if (preselectedStudentRef.current && currentUser?.id && !loading) {
      const studentId = preselectedStudentRef.current;
      preselectedStudentRef.current = null;
      handleStartConversation(studentId);
    }
  }, [currentUser?.id, loading]);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) {
      return 'Just now';
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else if (hours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const formatMessageTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const filteredConversations = conversations.filter(c =>
    c.otherParticipant?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.otherParticipant?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = availableUsers.filter(u =>
    u.name?.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  // Get total unread count
  const totalUnread = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Login Required</h2>
          <p className="text-muted-foreground">Please login to access messages.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading conversations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-180px)] flex rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
      {/* Conversations Sidebar */}
      <div className={cn(
        "w-full md:w-80 lg:w-96 flex-shrink-0 border-r border-border bg-card flex flex-col",
        showMobileChat ? "hidden md:flex" : "flex"
      )}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border bg-gradient-to-r from-card to-secondary/30">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-foreground">Messages</h2>
              <p className="text-sm text-muted-foreground">
                {effectiveRole === 'admin' ? 'Chat with students' : 'Chat with support'}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-orange-100 dark:hover:bg-orange-950/30"
              onClick={() => {
                setShowNewChatModal(true);
                fetchAvailableUsers();
              }}
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground opacity-50 mb-4" />
              <p className="text-muted-foreground">No conversations yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                {effectiveRole === 'admin'
                  ? 'Start a conversation with a student'
                  : 'Contact support to start chatting'}
              </p>
              <Button
                className="mt-4 bg-gradient-to-r from-orange-500 to-amber-500"
                onClick={() => {
                  setShowNewChatModal(true);
                  fetchAvailableUsers();
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Start New Chat
              </Button>
            </div>
          ) : (
            filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => {
                  setSelectedConversation(conversation);
                  setShowMobileChat(true);
                }}
                className={cn(
                  "w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors text-left border-b border-border/50",
                  selectedConversation?.id === conversation.id && "bg-orange-50 dark:bg-orange-950/20"
                )}
              >
                <Avatar className="w-12 h-12">
                  <AvatarImage src={conversation.otherParticipant?.avatar || undefined} />
                  <AvatarFallback className={cn(
                    "text-white font-semibold",
                    conversation.otherParticipant?.role === 'admin'
                      ? "bg-gradient-to-br from-purple-500 to-indigo-500"
                      : "bg-gradient-to-br from-orange-500 to-amber-500"
                  )}>
                    {conversation.otherParticipant?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground truncate">
                      {conversation.otherParticipant?.name || 'Unknown'}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {conversation.messages?.[0] ? formatTime(conversation.messages[0].createdAt) : formatTime(conversation.updatedAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate">
                      {conversation.messages?.[0]?.content || 'No messages yet'}
                    </p>
                    {conversation.unreadCount && conversation.unreadCount > 0 && (
                      <Badge className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className={cn(
        "flex-1 flex flex-col bg-background",
        showMobileChat ? "flex" : "hidden md:flex"
      )}>
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border bg-card">
              <button
                onClick={() => setShowMobileChat(false)}
                className="md:hidden p-2 hover:bg-secondary rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedConversation.otherParticipant?.avatar || undefined} />
                <AvatarFallback className={cn(
                  "text-white",
                  selectedConversation.otherParticipant?.role === 'admin'
                    ? "bg-gradient-to-br from-purple-500 to-indigo-500"
                    : "bg-gradient-to-br from-orange-500 to-amber-500"
                )}>
                  {selectedConversation.otherParticipant?.name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">
                  {selectedConversation.otherParticipant?.name || 'Unknown'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {selectedConversation.otherParticipant?.role === 'admin' ? 'Admin' : 'Student'}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/30">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-muted-foreground">Start the conversation</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Send a message to begin chatting
                  </p>
                </div>
              ) : (
                messages.map((message, index) => {
                  const isOwn = message.senderId === currentUser?.id;
                  const showAvatar = index === 0 || messages[index - 1]?.senderId !== message.senderId;

                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-2",
                        isOwn ? "flex-row-reverse" : ""
                      )}
                    >
                      {!isOwn && showAvatar && (
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={selectedConversation.otherParticipant?.avatar || undefined} />
                          <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-500 text-white text-xs">
                            {selectedConversation.otherParticipant?.name?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      {!isOwn && !showAvatar && <div className="w-8" />}

                      <div className={cn(
                        "max-w-[70%]",
                        isOwn ? "flex flex-col items-end" : ""
                      )}>
                        <div className={cn(
                          "rounded-2xl px-4 py-2.5",
                          isOwn
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-tr-md"
                            : "bg-card border border-border rounded-tl-md"
                        )}>
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        </div>
                        <div className={cn(
                          "flex items-center gap-1 mt-1 px-1",
                          isOwn ? "flex-row-reverse" : ""
                        )}>
                          <span className="text-xs text-muted-foreground">
                            {formatMessageTime(message.createdAt)}
                          </span>
                          {isOwn && (
                            <CheckCheck className={cn(
                              "w-3.5 h-3.5",
                              message.isRead ? "text-blue-500" : "text-muted-foreground"
                            )} />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-border bg-card p-4">
              <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                <div className="flex gap-1">
                  <Button type="button" variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground">
                    <ImageIcon className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="w-full px-4 py-3 bg-secondary rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <Smile className="w-5 h-5" />
                  </button>
                </div>
                <Button
                  type="submit"
                  disabled={!newMessage.trim() || sending}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-full h-11 w-11 p-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
              <MessageSquare className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Select a conversation</h3>
            <p className="text-muted-foreground max-w-sm mb-4">
              Choose a conversation from the sidebar to start messaging
            </p>
            <Button
              className="bg-gradient-to-r from-orange-500 to-amber-500"
              onClick={() => {
                setShowNewChatModal(true);
                fetchAvailableUsers();
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Start New Chat
            </Button>
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      {showNewChatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowNewChatModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-md max-h-[80vh] overflow-hidden z-10 flex flex-col">
            {/* Modal Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">Start New Conversation</h2>
                <p className="text-sm text-muted-foreground">
                  {effectiveRole === 'admin' ? 'Select a student to chat with' : 'Select an admin to chat with'}
                </p>
              </div>
              <button
                onClick={() => setShowNewChatModal(false)}
                className="p-2 hover:bg-secondary rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                />
              </div>
            </div>

            {/* Users List */}
            <div className="flex-1 overflow-y-auto p-2">
              {usersLoading ? (
                <div className="p-8 text-center">
                  <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground">Loading users...</p>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="p-8 text-center">
                  <Users className="w-12 h-12 text-muted-foreground opacity-50 mx-auto mb-4" />
                  <p className="text-muted-foreground">No users found</p>
                </div>
              ) : (
                filteredUsers.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleStartConversation(user.id)}
                    className="w-full flex items-center gap-3 p-3 hover:bg-secondary rounded-xl transition-colors text-left"
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar || undefined} />
                      <AvatarFallback className={cn(
                        "text-white font-semibold",
                        user.role === 'admin'
                          ? "bg-gradient-to-br from-purple-500 to-indigo-500"
                          : "bg-gradient-to-br from-orange-500 to-amber-500"
                      )}>
                        {user.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {user.name || 'Unknown'}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {user.role === 'admin' ? 'Admin' : 'Student'}
                    </Badge>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
