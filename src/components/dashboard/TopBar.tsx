'use client';

import { Search, Bell, MessageSquare, User, X, CheckCircle, AlertCircle, Info, Trophy, ChevronDown, LogIn, BookOpen, Settings, LogOut } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useDashboardStore } from '@/store/dashboard-store';
import { useDebounce } from '@/hooks/use-dashboard';
import { cn } from '@/lib/utils';
import { useState, useEffect, useRef } from 'react';
import { LoginModal } from './LoginModal';

const iconMap = {
  success: CheckCircle,
  warning: AlertCircle,
  info: Info,
  achievement: Trophy,
};

const colorMap = {
  success: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  warning: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30',
  info: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  achievement: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30',
};

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function TopBar() {
  const { 
    searchQuery, 
    setSearchQuery, 
    user,
    admin,
    currentUserRole,
    notifications, 
    markNotificationRead,
    unreadCount 
  } = useDashboardStore();

  // Get the current user based on role
  const currentUser = currentUserRole === 'admin' ? admin : user;
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const debouncedSearch = useDebounce(localSearch, 300);
  const unread = unreadCount();

  useEffect(() => {
    setSearchQuery(debouncedSearch);
  }, [debouncedSearch, setSearchQuery]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
    <header className="bg-card border-b border-border px-3 md:px-6 py-3 md:py-4 flex items-center gap-2 md:gap-6">
      {/* Page Title - Hidden on mobile */}
      <h1 className="hidden md:block text-2xl font-bold text-foreground animate-fade-in">
        Dashboard
      </h1>

      {/* Search Bar - pushed to the right */}
      <div className="w-64 sm:w-80 md:flex-1 md:max-w-md relative group ml-auto md:ml-0 mr-2 md:mr-0">
        <Search className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-orange-500 transition-colors" />
        <Input
          placeholder="Search..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="pl-8 md:pl-12 h-9 md:h-11 bg-secondary/50 dark:bg-secondary border-0 rounded-xl focus-visible:ring-orange-500 w-full transition-all duration-200 focus:bg-background dark:focus:bg-card focus:shadow-md text-sm"
        />
        {localSearch && (
          <button
            onClick={() => setLocalSearch('')}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary rounded-full transition-colors"
          >
            <X className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      {/* Right Actions - User profile at the end */}
      <div className="flex items-center gap-1 md:gap-4">
        {/* Notifications Dropdown - Hidden on very small screens */}
        <div ref={notificationRef} className="relative hidden sm:block">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={cn(
              'relative p-2 rounded-xl transition-all duration-200',
              showNotifications 
                ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-500' 
                : 'hover:bg-secondary text-muted-foreground'
            )}
          >
            <Bell className="w-5 h-5" />
            {unread > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                {unread}
              </span>
            )}
          </button>

          {/* Notifications Panel */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-card rounded-xl shadow-xl border border-border z-50 animate-slide-down overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Notifications</h3>
                {unread > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {unread} new
                  </Badge>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.slice(0, 5).map((notification) => {
                  const Icon = iconMap[notification.type];
                  return (
                    <div
                      key={notification.id}
                      onClick={() => markNotificationRead(notification.id)}
                      className={cn(
                        'p-4 border-b border-border hover:bg-secondary/50 cursor-pointer transition-colors',
                        !notification.read && 'bg-orange-50 dark:bg-orange-950/20'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn('p-2 rounded-lg', colorMap[notification.type])}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">
                            {notification.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatTimeAgo(new Date(notification.timestamp))}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-3 border-t border-border">
                <Button variant="ghost" className="w-full text-sm text-orange-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/20">
                  View All Notifications
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Messages - Hidden on very small screens */}
        <button className="relative p-2 rounded-xl hover:bg-secondary text-muted-foreground transition-colors hidden sm:flex">
          <MessageSquare className="w-5 h-5" />
          <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1.5 bg-orange-500 text-white text-xs rounded-full animate-bounce-in">
            3
          </Badge>
        </button>

        {/* Login Button - Visible on all screens */}
        <Button
          onClick={() => setShowLoginModal(true)}
          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 rounded-xl h-9 px-3 md:px-4 shadow-md shadow-orange-500/20 hover:shadow-orange-500/30 transition-all flex items-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span className="font-medium hidden sm:inline">Sign In</span>
        </Button>

        {/* User Avatar & Menu - Always visible, at the end */}
        <div ref={userMenuRef} className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-secondary transition-colors"
          >
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-foreground">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">{currentUser.role}</p>
            </div>
            <Avatar className="w-9 h-9 md:w-10 md:h-10 ring-2 ring-orange-100 dark:ring-orange-900">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback className="bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300">
                <User className="w-5 h-5" />
              </AvatarFallback>
            </Avatar>
            <ChevronDown className={cn(
              'w-4 h-4 text-muted-foreground transition-transform hidden md:block',
              showUserMenu && 'rotate-180'
            )} />
          </button>

          {/* User Menu Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-64 sm:w-56 bg-card rounded-xl shadow-xl border border-border z-[100] animate-slide-down overflow-hidden">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 ring-2 ring-orange-100 dark:ring-orange-900">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback className="bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300">
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Badge variant="secondary" className="text-xs">Level {currentUser.level}</Badge>
                  <Badge className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 border-0">
                    {currentUser.points.toLocaleString()} pts
                  </Badge>
                </div>
              </div>
              <div className="p-2">
                <button className="w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary rounded-lg transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" />
                  My Profile
                </button>
                <button className="w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary rounded-lg transition-colors flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  My Courses
                </button>
                <button className="w-full text-left px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary rounded-lg transition-colors flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
              <div className="p-2 border-t border-border">
                <button className="w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors flex items-center gap-2">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
    
    {/* Login Modal */}
    <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
}
