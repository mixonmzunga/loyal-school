'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Code,
  FileText,
  HelpCircle,
  MessageSquare,
  Trash2,
  Plus,
  X,
  Minimize2,
  Maximize2,
  MessageCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDashboardStore } from '@/store/dashboard-store';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
}

const suggestedPrompts = [
  { icon: Lightbulb, text: "Explain a complex topic simply", color: "text-yellow-500" },
  { icon: Code, text: "Help me write some code", color: "text-green-500" },
  { icon: FileText, text: "Summarize my notes", color: "text-blue-500" },
  { icon: HelpCircle, text: "Answer a question", color: "text-purple-500" },
];

const aiResponses = [
  "I'd be happy to help you with that! Let me think about the best way to approach this...",
  "That's a great question! Here's what I can tell you...",
  "I understand what you're looking for. Let me break this down for you...",
  "Interesting! Based on my knowledge, I can provide some insights on this topic...",
  "I'm here to assist you. Let me give you a comprehensive answer...",
];

export function ChatAIPopup() {
  const { user } = useDashboardStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([
    {
      id: '1',
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
    }
  ]);
  const [activeSessionId, setActiveSessionId] = useState('1');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const activeSession = sessions.find(s => s.id === activeSessionId);
  const messages = activeSession?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return `Hello ${user.name}! 👋 How can I assist you today? I'm here to help with your courses, assignments, or any questions you might have.`;
    }
    if (lowerMessage.includes('course') || lowerMessage.includes('class')) {
      return "I can help you with course-related questions! You can ask me about:\n\n• Course recommendations based on your interests\n• Explanations of complex topics\n• Study tips and strategies\n• Assignment guidance\n\nWhat would you like to know?";
    }
    if (lowerMessage.includes('help')) {
      return "I'm here to help! Here are some things I can assist you with:\n\n📚 **Course Support**\n- Explain difficult concepts\n- Provide study materials\n- Practice problems\n\n📝 **Assignments**\n- Brainstorm ideas\n- Review your work\n- Research assistance\n\n💡 **Learning Tips**\n- Study strategies\n- Time management\n- Note-taking methods\n\nWhat do you need help with?";
    }
    if (lowerMessage.includes('thank')) {
      return "You're welcome! 😊 I'm always happy to help. Feel free to ask me anything else anytime!";
    }
    
    const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
    return `${randomResponse}\n\nBased on your message about "${userMessage.slice(0, 50)}${userMessage.length > 50 ? '...' : ''}", I can provide more specific guidance if you'd like to share more details about what you're working on.`;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setSessions(prev => prev.map(session => {
      if (session.id === activeSessionId) {
        return {
          ...session,
          messages: [...session.messages, userMessage],
          title: session.messages.length === 0 ? inputValue.slice(0, 30) + (inputValue.length > 30 ? '...' : '') : session.title,
        };
      }
      return session;
    }));

    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(userMessage.content),
        timestamp: new Date(),
      };

      setSessions(prev => prev.map(session => {
        if (session.id === activeSessionId) {
          return {
            ...session,
            messages: [...session.messages, aiMessage],
          };
        }
        return session;
      }));
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setShowSidebar(false);
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    if (sessionId === activeSessionId) {
      const remaining = sessions.filter(s => s.id !== sessionId);
      setActiveSessionId(remaining[0]?.id || '');
    }
  };

  const handleSuggestedPrompt = (text: string) => {
    setInputValue(text);
    inputRef.current?.focus();
  };

  // Floating button when closed
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-lg shadow-orange-500/30 flex items-center justify-center text-white hover:scale-110 transition-transform group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with AI
        </span>
      </button>
    );
  }

  // Minimized state
  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-lg shadow-orange-500/30 text-white hover:scale-105 transition-transform"
        >
          <Bot className="w-5 h-5" />
          <span className="font-medium">Loyal AI</span>
          {messages.length > 0 && (
            <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
              {messages.length}
            </span>
          )}
        </button>
      </div>
    );
  }

  // Full popup
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={cn(
        "w-full bg-background rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200",
        isFullscreen ? "h-screen max-w-none rounded-none" : "max-w-4xl h-[85vh]"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors md:hidden"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">Loyal AI Assistant</h1>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Online • Ready to help
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSessions(prev => prev.map(s => 
                s.id === activeSessionId ? { ...s, messages: [] } : s
              ))}
              className="text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="text-muted-foreground hover:text-foreground"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar - Chat History */}
          <div className={cn(
            "w-64 flex-shrink-0 bg-card border-r border-border flex flex-col transition-all",
            showSidebar ? "flex" : "hidden md:flex"
          )}>
            <div className="p-3">
              <Button
                onClick={handleNewChat}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Chat
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-2">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-2">
                Recent Chats
              </div>
              {sessions.map(session => (
                <button
                  key={session.id}
                  onClick={() => {
                    setActiveSessionId(session.id);
                    setShowSidebar(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-3 rounded-xl mb-1 text-left group transition-colors",
                    activeSessionId === session.id
                      ? "bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300"
                      : "hover:bg-secondary text-foreground"
                  )}
                >
                  <MessageSquare className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 truncate text-sm">{session.title}</span>
                  {sessions.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSession(session.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-500 transition-opacity"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-border">
              <div className="flex items-center gap-3 p-3 bg-secondary rounded-xl">
                <Avatar className="w-9 h-9">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-sm">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground">Free Plan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col bg-background min-w-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center px-4 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">How can I help you today?</h2>
                  <p className="text-muted-foreground mb-8 max-w-md">
                    I'm your AI learning assistant. Ask me anything about your courses, get help with assignments, or explore new topics.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
                    {suggestedPrompts.map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestedPrompt(prompt.text)}
                        className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:border-orange-300 dark:hover:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-all text-left group"
                      >
                        <prompt.icon className={cn("w-5 h-5 flex-shrink-0", prompt.color)} />
                        <span className="text-sm font-medium text-foreground group-hover:text-orange-600 dark:group-hover:text-orange-400">
                          {prompt.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-4",
                        message.role === 'user' ? "flex-row-reverse" : ""
                      )}
                    >
                      <Avatar className={cn(
                        "w-8 h-8 flex-shrink-0",
                        message.role === 'user' 
                          ? "bg-gradient-to-br from-orange-500 to-amber-500"
                          : "bg-gradient-to-br from-purple-500 to-indigo-500"
                      )}>
                        <AvatarFallback className="bg-transparent text-white">
                          {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>

                      <div className={cn(
                        "flex-1 max-w-[80%]",
                        message.role === 'user' ? "flex flex-col items-end" : ""
                      )}>
                        <div className={cn(
                          "rounded-2xl px-4 py-3",
                          message.role === 'user'
                            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-tr-md"
                            : "bg-card border border-border rounded-tl-md"
                        )}>
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                        </div>

                        <div className={cn(
                          "flex items-center gap-1 mt-2",
                          message.role === 'user' ? "flex-row-reverse" : ""
                        )}>
                          <span className="text-xs text-muted-foreground">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          
                          {message.role === 'assistant' && (
                            <>
                              <button
                                onClick={() => handleCopy(message.content, message.id)}
                                className="p-1.5 hover:bg-secondary rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                              >
                                {copiedId === message.id ? (
                                  <Check className="w-3.5 h-3.5 text-green-500" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button className="p-1.5 hover:bg-secondary rounded-lg text-muted-foreground hover:text-green-500 transition-colors">
                                <ThumbsUp className="w-3.5 h-3.5" />
                              </button>
                              <button className="p-1.5 hover:bg-secondary rounded-lg text-muted-foreground hover:text-red-500 transition-colors">
                                <ThumbsDown className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-4">
                      <Avatar className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500">
                        <AvatarFallback className="bg-transparent text-white">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-card border border-border rounded-2xl rounded-tl-md px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="border-t border-border bg-card p-4">
              <div className="max-w-3xl mx-auto">
                <div className="relative flex items-end gap-2 bg-secondary rounded-2xl p-2">
                  <textarea
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message Loyal AI..."
                    rows={1}
                    className="flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none resize-none max-h-32"
                    style={{ minHeight: '40px' }}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 rounded-xl h-10 w-10 p-0 flex-shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Loyal AI can make mistakes. Consider checking important information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
