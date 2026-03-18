'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  LayoutDashboard,
  BookOpenCheck,
  Trophy,
  Network,
  Award,
  MessageSquare,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Clock,
  Play,
  User,
  LogOut,
  HelpCircle,
  Edit,
  TrendingUp,
  Calendar,
  Target,
  Camera,
  Save,
  Crown,
  Flame,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDashboardStore, Course, Module } from '@/store/dashboard-store';
import { ThemeToggle } from '../dashboard/ThemeToggle';
import { CourseCard as SharedCourseCard } from './RecommendedCoursesSection';
import { CourseDetailModal } from './CourseDetailModal';
import { LeaderboardPage } from './LeaderboardPage';
import { SkillGraphPage } from './SkillGraphPage';
import { CertificatesPage } from './CertificatesPage';
import { MessagesPage } from './MessagesPage';
import { SettingsPage } from './SettingsPage';
import { ChatAIPopup } from './ChatAIPopup';
import { cn } from '@/lib/utils';

type UserPage =
  | 'overview'
  | 'lessons'
  | 'leaderboard'
  | 'skill-graph'
  | 'courses'
  | 'certificates'
  | 'messages'
  | 'settings';

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'lessons', label: 'Lessons', icon: BookOpenCheck },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'skill-graph', label: 'Skill Graph', icon: Network },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings }
];

// Edit Profile Modal Component
function EditProfileModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { user, updateUser } = useDashboardStore();

  const [editedName, setEditedName] = useState(user.name);
  const [editedAvatar, setEditedAvatar] = useState(user.avatar);

  const handleSave = () => {
    updateUser({ name: editedName, avatar: editedAvatar });
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const generateRandomAvatar = () => {
    const seed = Date.now().toString(36);
    setEditedAvatar(`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={handleCancel} />
      <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden z-10">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200 dark:border-border flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Edit Profile</h2>
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <div className="relative group">
              <Avatar className="w-24 h-24 ring-4 ring-orange-100 dark:ring-orange-900">
                <AvatarImage src={editedAvatar} />
                <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-2xl">
                  {editedName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <button
                className="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
                onClick={generateRandomAvatar}
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-muted-foreground mt-3">Click camera to change avatar</p>
          </div>

          {/* Avatar Presets */}
          <div>
            <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground mb-2 block">Choose Avatar Style</label>
            <div className="grid grid-cols-5 gap-2">
              {['avataaars', 'bottts', 'micah', 'personas', 'adventurer'].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setEditedAvatar(`https://api.dicebear.com/7.x/${style}/svg?seed=${editedName.replace(/\s/g, '')}`)}
                  className={cn(
                    "p-1 rounded-lg border-2 transition-colors",
                    editedAvatar.includes(style) ? "border-orange-500" : "border-gray-200 dark:border-border hover:border-orange-300"
                  )}
                >
                  <img
                    src={`https://api.dicebear.com/7.x/${style}/svg?seed=${editedName.replace(/\s/g, '')}`}
                    alt={style}
                    className="w-10 h-10 mx-auto"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Name Input */}
          <div>
            <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Display Name</label>
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              className="mt-1 w-full px-4 py-3 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 dark:text-foreground"
              placeholder="Enter your name"
            />
          </div>

          {/* Email (Read-only) */}
          <div>
            <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="mt-1 w-full px-4 py-3 border border-gray-200 dark:border-border rounded-xl bg-gray-100 dark:bg-secondary text-gray-500 dark:text-muted-foreground cursor-not-allowed"
            />
            <p className="text-xs text-gray-400 dark:text-muted-foreground mt-1">Email cannot be changed</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-border flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
            onClick={handleSave}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

export function UserDashboard() {
  const { user, logout, enrolledCourses, modules, courses, enrollCourse } = useDashboardStore();
  const [activePage, setActivePage] = useState<UserPage>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editModalKey, setEditModalKey] = useState(0);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const openEditProfileModal = () => {
    setEditModalKey(prev => prev + 1);
    setShowEditProfileModal(true);
    setProfileDropdownOpen(false);
  };

  const renderContent = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage />;
      case 'lessons':
        return <MyLessonsPage />;
      case 'leaderboard':
        return <LeaderboardPage />;
      case 'skill-graph':
        return <SkillGraphPage />;
      case 'courses':
        return <BrowseCoursesPage />;
      case 'certificates':
        return <CertificatesPage />;
      case 'messages':
        return <MessagesPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] dark:bg-background">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 h-full bg-white dark:bg-card border-r border-gray-200 dark:border-border z-50 transition-all duration-300",
        sidebarOpen ? "w-64" : "w-20",
        mobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="font-bold text-gray-900 dark:text-foreground">Loyal School</h1>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Student Portal</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-180px)]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id as UserPage);
                setMobileSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all",
                activePage === item.id
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25"
                  : "text-gray-600 dark:text-muted-foreground hover:bg-gray-100 dark:hover:bg-secondary"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Premium Card */}
        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5" />
                <span className="font-semibold">Go Premium</span>
              </div>
              <p className="text-sm text-white/80 mb-3">Get unlimited access to all courses</p>
              <Button className="w-full bg-white text-orange-500 hover:bg-white/90">
                Upgrade Now
              </Button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className={cn(
        "transition-all duration-300",
        sidebarOpen ? "lg:ml-64" : "lg:ml-20"
      )}>
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-card border-b border-gray-200 dark:border-border sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:block p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-secondary border-0 rounded-xl w-64 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-xl">
              <Bell className="w-5 h-5 text-gray-600 dark:text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full" />
            </button>
            <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-xl">
              <MessageSquare className="w-5 h-5 text-gray-600 dark:text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
            </button>
            <div ref={profileDropdownRef} className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-border hover:bg-gray-50 dark:hover:bg-secondary/50 rounded-xl py-1.5 pr-2 transition-colors"
              >
                <Avatar className="w-9 h-9 ring-2 ring-orange-100 dark:ring-orange-900">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-900 dark:text-foreground">{user.name}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">Student</p>
                </div>
                <ChevronDown className={cn(
                  "w-4 h-4 text-gray-400 hidden md:block transition-transform",
                  profileDropdownOpen && "rotate-180"
                )} />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-card rounded-2xl shadow-xl border border-gray-100 dark:border-border z-50 overflow-hidden animate-in fade-in-0 zoom-in-95">
                  {/* User Info Header */}
                  <div className="p-4 bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 ring-2 ring-white/30">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="bg-white/20 text-white text-lg">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-white/80">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1">
                        <Trophy className="w-4 h-4 text-yellow-300" />
                        <span className="text-sm font-medium">{user.points.toLocaleString()} pts</span>
                      </div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-0">
                        Level {user.level}
                      </Badge>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2">
                    <button
                      onClick={openEditProfileModal}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 dark:text-foreground hover:bg-gray-100 dark:hover:bg-secondary rounded-xl transition-colors"
                    >
                      <Edit className="w-5 h-5 text-gray-500 dark:text-muted-foreground" />
                      <span className="font-medium">Edit Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setActivePage('settings');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 dark:text-foreground hover:bg-gray-100 dark:hover:bg-secondary rounded-xl transition-colors"
                    >
                      <User className="w-5 h-5 text-gray-500 dark:text-muted-foreground" />
                      <span className="font-medium">My Profile</span>
                    </button>
                    <button
                      onClick={() => {
                        setActivePage('settings');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 dark:text-foreground hover:bg-gray-100 dark:hover:bg-secondary rounded-xl transition-colors"
                    >
                      <Settings className="w-5 h-5 text-gray-500 dark:text-muted-foreground" />
                      <span className="font-medium">Account Settings</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 dark:text-foreground hover:bg-gray-100 dark:hover:bg-secondary rounded-xl transition-colors">
                      <HelpCircle className="w-5 h-5 text-gray-500 dark:text-muted-foreground" />
                      <span className="font-medium">Help & Support</span>
                    </button>
                  </div>

                  {/* Logout Button */}
                  <div className="p-2 border-t border-gray-100 dark:border-border">
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6">
          <div className="flex flex-col xl:flex-row gap-6">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {renderContent()}
            </div>

            {/* Right Panel */}
            <div className="hidden xl:block w-80 space-y-6">
              {/* User Profile Card */}
              <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
                <div className="text-center">
                  <Avatar className="w-20 h-20 mx-auto ring-4 ring-orange-100 dark:ring-orange-900">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-2xl">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 font-bold text-gray-900 dark:text-foreground">{user.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">{user.role}</p>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{user.points.toLocaleString()}</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">Points</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{user.streak}</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">Day Streak</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {user.badges.map((badge, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Learning Stats */}
              <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
                <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Learning Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Enrolled Courses</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">{enrolledCourses.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Completed Lessons</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">
                      {modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Certificates</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Total Watch Time</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">48h</span>
                  </div>
                </div>
              </div>

              {/* Logout */}
              <Button
                onClick={logout}
                variant="outline"
                className="w-full text-red-500 border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950/20"
              >
                Sign Out
              </Button>
            </div>
          </div>
        </main>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfileModal && (
        <EditProfileModal
          key={editModalKey}
          isOpen={showEditProfileModal}
          onClose={() => setShowEditProfileModal(false)}
        />
      )}

      {/* Chat AI Popup */}
      <ChatAIPopup />
    </div>
  );
}

// Overview Page Component
function OverviewPage() {
  const { user, enrolledCourses, modules } = useDashboardStore();
  const weeklyActivity = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 1.5 },
    { day: 'Wed', hours: 3.0 },
    { day: 'Thu', hours: 2.0 },
    { day: 'Fri', hours: 2.5 },
    { day: 'Sat', hours: 1.0 },
    { day: 'Sun', hours: 0.5 }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user.name}! 👋</h1>
        <p className="text-white/80 mt-1">Continue your learning journey. You're doing great!</p>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5">
            <Trophy className="w-4 h-4 text-yellow-300" />
            <span className="text-sm font-medium">{user.points.toLocaleString()} points</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5">
            <Target className="w-4 h-4" />
            <span className="text-sm font-medium">{user.streak} day streak</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{enrolledCourses.length}</p>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Enrolled Courses</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <BookOpenCheck className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">
                {modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0)}
              </p>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Completed Lessons</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">2</p>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Certificates</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Learning */}
      <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-foreground">Continue Learning</h3>
          <Button variant="ghost" size="sm" className="text-orange-500">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="space-y-4">
          {enrolledCourses.length > 0 ? (
            enrolledCourses.slice(0, 2).map((course) => (
              <div key={course.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-secondary/50 rounded-xl hover:bg-gray-100 dark:hover:bg-secondary transition-colors cursor-pointer">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-foreground truncate">{course.title}</p>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">{course.instructor}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Progress value={course.progress || 0} className="w-20 h-2" />
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">{course.progress || 0}%</span>
                  </div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                  <Play className="w-4 h-4 mr-1" />
                  Resume
                </Button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No courses enrolled yet. Browse courses to start learning!</p>
            </div>
          )}
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
        <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Your Learning Activity</h3>
        <div className="flex items-end justify-between h-32 gap-2">
          {weeklyActivity.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-orange-500 to-amber-400 rounded-t-lg hover:from-orange-600 hover:to-amber-500 transition-all cursor-pointer"
                style={{ height: `${(day.hours / 4) * 100}%` }}
              />
              <span className="text-xs text-gray-500 dark:text-muted-foreground">{day.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Browse Courses Page - Matches home page layout
function BrowseCoursesPage() {
  const { courses, enrolledCourses, addNotification, user, isAuthenticated } = useDashboardStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isEnrolling, setIsEnrolling] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const categories = ['All', 'Development', 'Design', 'Data Science', 'Business'];

  // Filter courses by search and category only - don't hide enrolled courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEnroll = async (courseId: string, courseTitle: string) => {
    if (!isAuthenticated || !user?.id) {
      addNotification({
        type: 'warning',
        title: 'Login Required',
        message: 'Please login to enroll in courses.',
      });
      return;
    }

    setIsEnrolling(courseId);
    
    try {
      const response = await fetch('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          courseId: courseId,
        }),
      });

      const data = await response.json();

      if (data.success || data.alreadyEnrolled) {
        useDashboardStore.getState().enrollCourse(courseId);
        addNotification({
          type: 'success',
          title: 'Successfully Enrolled! 🎓',
          message: `You've enrolled in "${courseTitle}". Start learning now!`,
        });
      } else {
        addNotification({
          type: 'error',
          title: 'Enrollment Failed',
          message: data.error || 'Could not enroll in course. Please try again.',
        });
      }
    } catch (error) {
      console.error('Enrollment error:', error);
      useDashboardStore.getState().enrollCourse(courseId);
      addNotification({
        type: 'success',
        title: 'Successfully Enrolled! 🎓',
        message: `You've enrolled in "${courseTitle}". Start learning now!`,
      });
    }
    
    setIsEnrolling(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Recommended Courses For You</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Discover new courses to enhance your skills</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search courses by title or instructor..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 dark:text-foreground"
        />
      </div>

      {/* Category Filters - Same style as home page */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200',
              selectedCategory === category
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-white dark:bg-card text-gray-600 dark:text-muted-foreground hover:bg-gray-100 dark:hover:bg-secondary border border-gray-200 dark:border-border'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Courses Grid - Same style as home page (2 columns on larger screens) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredCourses.map((course, index) => (
          <div
            key={course.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <SharedCourseCard
              course={course}
              onCourseClick={setSelectedCourse}
            />
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white dark:bg-card rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-border text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-muted-foreground" />
          <p className="text-lg font-medium text-gray-900 dark:text-foreground">No courses found</p>
          <p className="text-sm text-gray-500 dark:text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}

// My Lessons Page
function MyLessonsPage() {
  const { modules, completeLesson } = useDashboardStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">My Lessons</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Track your learning progress</p>
      </div>

      {/* Modules */}
      <div className="space-y-4">
        {modules.map((module) => (
          <div key={module.id} className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border overflow-hidden">
            {/* Module Header */}
            <div className="p-4 bg-gray-50 dark:bg-secondary/50 border-b border-gray-100 dark:border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-foreground">{module.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">{module.description}</p>
                </div>
                <Badge variant="secondary">
                  {module.lessons.filter(l => l.completed).length}/{module.lessons.length} completed
                </Badge>
              </div>
              <Progress
                value={(module.lessons.filter(l => l.completed).length / module.lessons.length) * 100}
                className="mt-3 h-2"
              />
            </div>

            {/* Lessons List */}
            <div className="divide-y divide-gray-100 dark:divide-border">
              {module.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                    lesson.completed
                      ? "bg-green-100 dark:bg-green-900/30 text-green-500"
                      : "bg-gray-100 dark:bg-secondary text-gray-400"
                  )}>
                    {lesson.completed ? (
                      <BookOpenCheck className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-foreground">{lesson.title}</p>
                    <p className="text-sm text-gray-500 dark:text-muted-foreground">{lesson.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-xs">
                      {lesson.type}
                    </Badge>
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">{lesson.duration}</span>
                    {!lesson.completed && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => completeLesson(lesson.id)}
                        className="text-green-500 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-950/20"
                      >
                        Mark Complete
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Certificates Page
function CertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">My Certificates</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Your earned certificates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Certificate Card */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-foreground">UI/UX Design Fundamentals</h3>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Completed on Jan 15, 2024</p>
            </div>
          </div>
          <Button className="w-full mt-4" variant="outline">
            View Certificate
          </Button>
        </div>

        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-foreground">JavaScript Basics</h3>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Completed on Dec 20, 2023</p>
            </div>
          </div>
          <Button className="w-full mt-4" variant="outline">
            View Certificate
          </Button>
        </div>
      </div>
    </div>
  );
}

// Settings Page
function SettingsPage() {
  const { user } = useDashboardStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Settings</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Manage your account settings</p>
      </div>

      <div className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border p-6">
        <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Account Information</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-500 dark:text-muted-foreground">Name</label>
            <p className="font-medium text-gray-900 dark:text-foreground">{user.name}</p>
          </div>
          <div>
            <label className="text-sm text-gray-500 dark:text-muted-foreground">Email</label>
            <p className="font-medium text-gray-900 dark:text-foreground">{user.email}</p>
          </div>
          <div>
            <label className="text-sm text-gray-500 dark:text-muted-foreground">Role</label>
            <p className="font-medium text-gray-900 dark:text-foreground">{user.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Coming Soon Page
function ComingSoonPage({ page }: { page: string }) {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-foreground capitalize">{page}</h2>
        <p className="text-gray-500 dark:text-muted-foreground mt-2">This page is coming soon!</p>
      </div>
    </div>
  );
}
