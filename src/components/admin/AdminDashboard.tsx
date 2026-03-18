'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen,
  LayoutDashboard,
  BookOpenCheck,
  Trophy,
  Network,
  GraduationCap,
  Award,
  MessageSquare,
  Users,
  UserCheck,
  CreditCard,
  BarChart3,
  Settings,
  Crown,
  Search,
  Bell,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Clock,
  Play,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Plus,
  Download,
  Send,
  User,
  LogOut,
  HelpCircle,
  FileText,
  Video,
  Link,
  Cloud,
  Upload,
  ClipboardList,
  CheckCircle,
  Circle,
  GripVertical,
  Copy,
  FolderOpen,
  Youtube,
  File,
  ExternalLink,
  Calendar,
  AlertCircle,
  Camera,
  Save,
  Star,
  Layers
} from 'lucide-react';
import { CourseEditModal } from './CourseEditModal';
import { MessagesPage as SharedMessagesPage } from '../dashboard/MessagesPage';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDashboardStore } from '@/store/dashboard-store';
import { ThemeToggle } from '../dashboard/ThemeToggle';
import { cn } from '@/lib/utils';

type AdminPage = 
  | 'overview' 
  | 'lessons' 
  | 'leaderboard' 
  | 'skill-graph' 
  | 'courses' 
  | 'certificates' 
  | 'messages' 
  | 'students' 
  | 'instructors' 
  | 'payments' 
  | 'analytics' 
  | 'settings';

// Data will be loaded from database APIs in each page component

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'lessons', label: 'Lessons', icon: BookOpenCheck },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'instructors', label: 'Instructors', icon: UserCheck },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'skill-graph', label: 'Skill Graph', icon: Network },
  { id: 'settings', label: 'Settings', icon: Settings }
];

// Edit Profile Modal Component (separate to avoid hydration issues)
function EditProfileModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void;
}) {
  const { admin, updateUser } = useDashboardStore();
  
  // Simple state initialization - the key on the parent will reset this when modal opens
  const [editedName, setEditedName] = useState(admin.name);
  const [editedAvatar, setEditedAvatar] = useState(admin.avatar);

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
              value={admin.email}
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

export function AdminDashboard() {
  const { admin, logout } = useDashboardStore();
  const [activePage, setActivePage] = useState<AdminPage>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [editModalKey, setEditModalKey] = useState(0);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  
  // Sidebar stats
  const [weeklyActivity, setWeeklyActivity] = useState<{ day: string; hours: number }[]>([]);
  const [sidebarStats, setSidebarStats] = useState({ coursesInProgress: 0, coursesCompleted: 0, certificates: 0, watchTime: 0 });

  // Fetch sidebar stats
  useEffect(() => {
    const fetchSidebarStats = async () => {
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        if (data.weeklyActivity) {
          setWeeklyActivity(data.weeklyActivity);
        }
        if (data.stats) {
          setSidebarStats({
            coursesInProgress: data.stats.totalEnrollments || 0,
            coursesCompleted: data.stats.completedCourses || 0,
            certificates: data.stats.completedCourses || 0,
            watchTime: Math.round((data.stats.totalEnrollments || 0) * 5),
          });
        }
      } catch (error) {
        console.error('Failed to fetch sidebar stats:', error);
      }
    };
    fetchSidebarStats();
  }, []);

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

  // Handle messaging a student from StudentsPage
  const handleMessageStudent = (studentId: string) => {
    setActivePage('messages');
    // Store the student ID to pre-select in messages
    sessionStorage.setItem('messageStudentId', studentId);
  };

  const renderContent = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage />;
      case 'courses':
        return <CoursesPage />;
      case 'lessons':
        return <LessonsPage />;
      case 'students':
        return <StudentsPage onMessageStudent={handleMessageStudent} />;
      case 'instructors':
        return <InstructorsPage />;
      case 'messages':
        return <SharedMessagesPage userRole="admin" />;
      case 'leaderboard':
        return <LeaderboardPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <ComingSoonPage page={activePage} />;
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
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Admin Panel</p>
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
                setActivePage(item.id as AdminPage);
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
              <p className="text-sm text-white/80 mb-3">Unlock all features and analytics</p>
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
                placeholder="Search..."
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
                  <AvatarImage src={admin.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                    SA
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-900 dark:text-foreground">{admin.name}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">Super Admin</p>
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
                        <AvatarImage src={admin.avatar} />
                        <AvatarFallback className="bg-white/20 text-white text-lg">
                          SA
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{admin.name}</p>
                        <p className="text-sm text-white/80">{admin.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1">
                        <Trophy className="w-4 h-4 text-yellow-300" />
                        <span className="text-sm font-medium">{admin.points.toLocaleString()} pts</span>
                      </div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-0">
                        Level {admin.level}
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

            {/* Right Analytics Panel */}
            <div className="hidden xl:block w-80 space-y-6">
              {/* User Profile Card */}
              <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
                <div className="text-center">
                  <Avatar className="w-20 h-20 mx-auto ring-4 ring-orange-100 dark:ring-orange-900">
                    <AvatarImage src={admin.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-2xl">
                      SA
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 font-bold text-gray-900 dark:text-foreground">{admin.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">Super Admin</p>
                  <div className="flex justify-center gap-4 mt-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{admin.points.toLocaleString()}</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">Points</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{admin.streak}</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">Day Streak</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weekly Activity */}
              <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
                <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Weekly Activity</h3>
                <div className="flex items-end justify-between h-32 gap-2">
                  {weeklyActivity.length > 0 ? weeklyActivity.map((day, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-gradient-to-t from-orange-500 to-amber-400 rounded-t-lg transition-all"
                        style={{ height: `${(day.hours / 7) * 100}%` }}
                      />
                      <span className="text-xs text-gray-500 dark:text-muted-foreground">{day.day}</span>
                    </div>
                  )) : (
                    <div className="flex-1 flex items-center justify-center h-full text-gray-400 dark:text-muted-foreground text-sm">
                      No activity data
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
                <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Courses in Progress</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">{sidebarStats.coursesInProgress}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Courses Completed</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">{sidebarStats.coursesCompleted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Certificates Earned</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">{sidebarStats.certificates}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">Total Watch Time</span>
                    <span className="font-semibold text-gray-900 dark:text-foreground">{sidebarStats.watchTime}h</span>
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
    </div>
  );
}

// Overview Page Component
function OverviewPage() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    completedCourses: 0,
    totalRevenue: 0,
    studentGrowth: 0,
    courseGrowth: 0,
    completionGrowth: 0,
    revenueGrowth: 0,
    totalEnrollments: 0,
  });
  const [weeklyActivity, setWeeklyActivity] = useState<{ day: string; hours: number }[]>([]);
  const [recentStudents, setRecentStudents] = useState<any[]>([]);
  const [topCourses, setTopCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        if (data.stats) {
          setStats(data.stats);
          setWeeklyActivity(data.weeklyActivity || []);
          setRecentStudents(data.recentStudents || []);
          setTopCourses(data.topCourses || []);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-12">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Students" 
          value={stats.totalStudents.toLocaleString()} 
          change={stats.studentGrowth}
          icon={Users}
          color="orange"
        />
        <StatCard 
          title="Active Courses" 
          value={stats.activeCourses} 
          change={stats.courseGrowth}
          icon={BookOpen}
          color="blue"
        />
        <StatCard 
          title="Completed Courses" 
          value={stats.completedCourses.toLocaleString()} 
          change={stats.completionGrowth}
          icon={GraduationCap}
          color="green"
        />
        <StatCard 
          title="Total Revenue" 
          value={`MWK ${stats.totalRevenue.toLocaleString()}`} 
          change={stats.revenueGrowth}
          icon={CreditCard}
          color="purple"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Activity Chart */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Weekly Learning Activity</h3>
          <div className="flex items-end justify-between h-48 gap-2">
            {weeklyActivity.length > 0 ? weeklyActivity.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-orange-500 to-amber-400 rounded-t-lg hover:from-orange-600 hover:to-amber-500 transition-all cursor-pointer"
                  style={{ height: `${(day.hours / 7) * 100}%` }}
                />
                <span className="text-xs text-gray-500 dark:text-muted-foreground">{day.day}</span>
              </div>
            )) : (
              <div className="flex-1 flex items-center justify-center h-full text-gray-500 dark:text-muted-foreground">
                No activity data yet
              </div>
            )}
          </div>
        </div>

        {/* Course Popularity */}
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Course Popularity</h3>
          <div className="space-y-4">
            {topCourses.length > 0 ? topCourses.slice(0, 4).map((course, i) => (
              <div key={course.id || i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-foreground truncate">{course.title}</p>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">{course.students?.toLocaleString() || 0} students</p>
                </div>
                <Badge variant="secondary" className="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                  {course.rating || 0} ★
                </Badge>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500 dark:text-muted-foreground">
                No courses published yet
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-foreground">Recent Students</h3>
          <Button variant="ghost" size="sm" className="text-orange-500">
            View All <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          {recentStudents.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-muted-foreground">Student</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden sm:table-cell">Courses</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-muted-foreground">Progress</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden md:table-cell">Join Date</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((student) => (
                  <tr key={student.id} className="border-b border-gray-50 dark:border-border hover:bg-gray-50 dark:hover:bg-secondary/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                            {student.name.split(' ').map((n: string) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-foreground">{student.name}</p>
                          <p className="text-sm text-gray-500 dark:text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <Badge variant="secondary">{student.courses} courses</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Progress value={student.progress} className="w-20 h-2" />
                        <span className="text-sm text-gray-500 dark:text-muted-foreground">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell text-sm text-gray-500 dark:text-muted-foreground">
                      {student.joinDate}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-muted-foreground">
              No students enrolled yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Courses Page Component
function CoursesPage() {
  const { courses, setCourses } = useDashboardStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'students' | 'reviews'>('overview');
  const [isLoading, setIsLoading] = useState(false);
  
  const [editingCourse, setEditingCourse] = useState<typeof courses[0] | null>(null);
  const [viewingCourse, setViewingCourse] = useState<typeof courses[0] | null>(null);
  const [newCourse, setNewCourse] = useState({
    title: '',
    instructor: '',
    price: '',
    originalPrice: '',
    category: 'Development',
    level: 'Beginner',
    duration: '',
    description: '',
    image: '',
    status: 'draft'
  });

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/courses');
        const data = await response.json();
        if (data.courses) {
          setCourses(data.courses.map((c: any) => ({
            id: c.id,
            title: c.title,
            description: c.description || '',
            instructor: c.instructor || 'Unknown',
            students: c.students || c.studentCount || 0,
            rating: c.rating || 0,
            reviews: c.reviews || 0,
            price: c.price || 0,
            originalPrice: c.originalPrice || null,
            status: c.status || 'draft',
            category: c.category || 'Development',
            level: c.level || 'Beginner',
            duration: c.duration || '0h 00m',
            image: c.image || '',
            lessons: c.modules?.reduce((acc: number, m: any) => acc + (m.lessons?.length || 0), 0) || 0,
            modules: c.modules || [],
            skills: c.skills || [],
          })));
        }
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourses();
  }, [setCourses]);

  // Filter courses
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || course.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Toggle course status
  const toggleStatus = async (id: string) => {
    const course = courses.find(c => c.id === id);
    if (!course) return;
    
    const newStatus = course.status === 'published' ? 'draft' : 'published';
    
    try {
      await fetch(`/api/courses/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      
      setCourses(courses.map(c => 
        c.id === id ? { ...c, status: newStatus } : c
      ));
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  // Add course
  const handleAddCourse = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newCourse.title,
          instructor: newCourse.instructor,
          price: parseFloat(newCourse.price) || 0,
          originalPrice: parseFloat(newCourse.originalPrice) || null,
          category: newCourse.category,
          level: newCourse.level,
          duration: newCourse.duration,
          description: newCourse.description,
          image: newCourse.image,
          status: newCourse.status,
        }),
      });
      
      const data = await response.json();
      if (data.course) {
        setCourses([{
          id: data.course.id,
          title: data.course.title,
          instructor: data.course.instructor || 'Unknown',
          students: 0,
          rating: 0,
          price: data.course.price || 0,
          originalPrice: data.course.originalPrice,
          status: data.course.status || 'draft',
          category: data.course.category || 'Development',
          level: data.course.level || 'Beginner',
          duration: data.course.duration || '0h 00m',
          image: data.course.image || '',
        }, ...courses]);
      }
      
      setNewCourse({ 
        title: '', 
        instructor: '', 
        price: '', 
        originalPrice: '',
        category: 'Development', 
        level: 'Beginner',
        duration: '', 
        description: '',
        image: '',
        status: 'draft'
      });
      setShowAddModal(false);
    } catch (error) {
      console.error('Failed to add course:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete course
  const handleDeleteCourse = async (id: string) => {
    try {
      await fetch(`/api/courses/${id}`, { method: 'DELETE' });
      setCourses(courses.filter(c => c.id !== id));
    } catch (error) {
      console.error('Failed to delete course:', error);
    }
    setShowDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Courses Management</h1>
          <p className="text-gray-500 dark:text-muted-foreground">Manage and organize your courses</p>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white dark:bg-card rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-border">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-secondary border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {(['all', 'published', 'draft'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                  statusFilter === status 
                    ? "bg-orange-500 text-white" 
                    : "bg-gray-100 dark:bg-secondary text-gray-600 dark:text-muted-foreground hover:bg-gray-200 dark:hover:bg-secondary/80"
                )}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex gap-1 bg-gray-100 dark:bg-secondary rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'grid' ? "bg-white dark:bg-card shadow-sm" : "hover:bg-white/50 dark:hover:bg-card/50"
              )}
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="1" width="6" height="6" rx="1" />
                <rect x="9" y="1" width="6" height="6" rx="1" />
                <rect x="1" y="9" width="6" height="6" rx="1" />
                <rect x="9" y="9" width="6" height="6" rx="1" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={cn(
                "p-2 rounded-lg transition-colors",
                viewMode === 'table' ? "bg-white dark:bg-card shadow-sm" : "hover:bg-white/50 dark:hover:bg-card/50"
              )}
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="2" width="14" height="3" rx="1" />
                <rect x="1" y="7" width="14" height="3" rx="1" />
                <rect x="1" y="12" width="14" height="3" rx="1" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <p className="text-sm text-gray-500 dark:text-muted-foreground">Total Courses</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{courses.length}</p>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <p className="text-sm text-gray-500 dark:text-muted-foreground">Published</p>
          <p className="text-2xl font-bold text-green-500">{courses.filter(c => c.status === 'published').length}</p>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <p className="text-sm text-gray-500 dark:text-muted-foreground">Drafts</p>
          <p className="text-2xl font-bold text-yellow-500">{courses.filter(c => c.status === 'draft').length}</p>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <p className="text-sm text-gray-500 dark:text-muted-foreground">Total Students</p>
          <p className="text-2xl font-bold text-orange-500">{courses.reduce((acc, c) => acc + (c.students || 0), 0).toLocaleString()}</p>
        </div>
      </div>

      {/* Courses Grid/Table */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="h-40 bg-gradient-to-br from-orange-400 to-amber-300 relative">
                <button
                  onClick={() => toggleStatus(course.id)}
                  className={cn(
                    "absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium transition-colors",
                    course.status === 'published' 
                      ? "bg-green-500 text-white hover:bg-green-600" 
                      : "bg-yellow-500 text-white hover:bg-yellow-600"
                  )}
                >
                  {course.status}
                </button>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-white/30" />
                </div>
                <div className="absolute bottom-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-700">
                    {course.category}
                  </Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-foreground truncate">{course.title}</h3>
                <p className="text-sm text-gray-500 dark:text-muted-foreground">{course.instructor}</p>
                
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500 dark:text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpenCheck className="w-4 h-4" />
                    {course.lessons}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-border">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500">★</span>
                    <span className="font-medium text-gray-900 dark:text-foreground">{course.rating}</span>
                  </div>
                  <span className="text-xl font-bold text-orange-500">MWK {course.price?.toLocaleString() || '0'}</span>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => {
                      setEditingCourse(course);
                      setShowEditModal(true);
                    }}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setViewingCourse(course);
                      setShowViewModal(true);
                      setActiveTab('overview');
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
                    onClick={() => setShowDeleteConfirm(course.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Delete Confirmation */}
              {showDeleteConfirm === course.id && (
                <div className="absolute inset-0 bg-white/95 dark:bg-card/95 flex flex-col items-center justify-center p-4 rounded-2xl">
                  <Trash2 className="w-12 h-12 text-red-500 mb-3" />
                  <p className="font-semibold text-gray-900 dark:text-foreground mb-1">Delete Course?</p>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground text-center mb-4">This action cannot be undone.</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowDeleteConfirm(null)}>
                      Cancel
                    </Button>
                    <Button size="sm" className="bg-red-500 hover:bg-red-600" onClick={() => handleDeleteCourse(course.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-secondary/50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Course</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden sm:table-cell">Category</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden md:table-cell">Students</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Price</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="border-b border-gray-50 dark:border-border hover:bg-gray-50 dark:hover:bg-secondary/50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-amber-300 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-6 h-6 text-white/50" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-foreground">{course.title}</p>
                          <p className="text-sm text-gray-500 dark:text-muted-foreground">{course.instructor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden sm:table-cell">
                      <Badge variant="secondary">{course.category}</Badge>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <span className="text-gray-900 dark:text-foreground">{course.students.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => toggleStatus(course.id)}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                          course.status === 'published' 
                            ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" 
                            : "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400"
                        )}
                      >
                        {course.status}
                      </button>
                    </td>
                    <td className="py-4 px-6 font-bold text-orange-500">MWK {course.price?.toLocaleString() || '0'}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => {
                            setEditingCourse(course);
                            setShowEditModal(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => {
                            setViewingCourse(course);
                            setShowViewModal(true);
                            setActiveTab('overview');
                          }}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-500 hover:text-red-600"
                          onClick={() => setShowDeleteConfirm(course.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="bg-white dark:bg-card rounded-2xl p-12 shadow-sm border border-gray-100 dark:border-border text-center">
          <BookOpen className="w-16 h-16 text-gray-300 dark:text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">No courses found</h3>
          <p className="text-gray-500 dark:text-muted-foreground mb-4">Try adjusting your search or filter to find what you're looking for.</p>
          <Button onClick={() => { setSearchQuery(''); setStatusFilter('all'); }}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
            {/* Header */}
            <div className="sticky top-0 bg-white dark:bg-card p-6 border-b border-gray-200 dark:border-border flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Add New Course</h2>
                <p className="text-sm text-gray-500 dark:text-muted-foreground">Fill in the details to create a new course</p>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Form */}
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider">Basic Information</h3>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                    Course Title <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    value={newCourse.title}
                    onChange={(e) => setNewCourse(prev => ({ ...prev, title: e.target.value }))}
                    className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="e.g., Complete Web Development Bootcamp"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                    Description
                  </label>
                  <textarea 
                    value={newCourse.description}
                    onChange={(e) => setNewCourse(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    placeholder="Describe what students will learn in this course..."
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                    Instructor Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    value={newCourse.instructor}
                    onChange={(e) => setNewCourse(prev => ({ ...prev, instructor: e.target.value }))}
                    className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="e.g., John Doe"
                  />
                </div>
              </div>
              
              {/* Category & Level */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider">Category & Level</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Category</label>
                    <select 
                      value={newCourse.category}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, category: e.target.value }))}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="Development">Development</option>
                      <option value="Design">Design</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Business">Business</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Photography">Photography</option>
                      <option value="Music">Music</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Level</label>
                    <select 
                      value={newCourse.level || 'Beginner'}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, level: e.target.value }))}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Pricing */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider">Pricing</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                      Price (MWK) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative mt-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">MWK</span>
                      <input 
                        type="number" 
                        value={newCourse.price}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, price: e.target.value }))}
                        className="w-full pl-14 pr-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="50000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                      Original Price (MWK)
                    </label>
                    <div className="relative mt-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs">MWK</span>
                      <input 
                        type="number" 
                        value={newCourse.originalPrice || ''}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, originalPrice: e.target.value }))}
                        className="w-full pl-14 pr-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="100000"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Set for discount display</p>
                  </div>
                </div>
              </div>
              
              {/* Course Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider">Course Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Duration</label>
                    <input 
                      type="text" 
                      value={newCourse.duration}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, duration: e.target.value }))}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="e.g., 24h 30m"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Status</label>
                    <select 
                      value={newCourse.status || 'draft'}
                      onChange={(e) => setNewCourse(prev => ({ ...prev, status: e.target.value }))}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Course Image URL</label>
                  <input 
                    type="text" 
                    value={newCourse.image || ''}
                    onChange={(e) => setNewCourse(prev => ({ ...prev, image: e.target.value }))}
                    className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter a URL for the course thumbnail image</p>
                </div>
              </div>
            </div>
            
            {/* Footer */}
            <div className="sticky bottom-0 bg-white dark:bg-card p-6 border-t border-gray-200 dark:border-border flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600" 
                onClick={handleAddCourse}
                disabled={!newCourse.title || !newCourse.instructor || !newCourse.price}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Course
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Full Edit Course Modal */}
      <CourseEditModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingCourse(null);
        }}
        course={editingCourse ? {
          id: editingCourse.id,
          title: editingCourse.title,
          description: editingCourse.description || '',
          instructor: editingCourse.instructor || '',
          price: editingCourse.price || 0,
          originalPrice: editingCourse.originalPrice || null,
          image: editingCourse.image || '',
          category: editingCourse.category || 'Development',
          level: editingCourse.level || 'Beginner',
          duration: editingCourse.duration || '0h 00m',
          status: editingCourse.status || 'draft',
          rating: editingCourse.rating || 0,
          reviews: editingCourse.reviews || 0,
          students: editingCourse.students || 0,
          modules: (editingCourse.modules || []).map((m: any) => ({
            id: m.id,
            title: m.title,
            description: m.description || '',
            order: m.order || 0,
            lessons: (m.lessons || []).map((l: any) => ({
              id: l.id,
              title: l.title,
              description: l.description || '',
              duration: l.duration || '0:00',
              type: l.type || 'video',
              order: l.order || 0,
              videoUrl: l.videoUrl || '',
              isPreview: false,
            })),
          })),
          skills: (editingCourse.skills || []).map((s: any) => ({
            id: s.id,
            name: s.name,
            category: s.category || 'General',
          })),
          requirements: [],
          objectives: [],
          targetAudience: [],
        } : null}
        onSave={async (updatedCourse) => {
          try {
            const response = await fetch(`/api/courses/${updatedCourse.id}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updatedCourse),
            });
            
            if (response.ok) {
              // Refresh courses list
              const coursesResponse = await fetch('/api/courses');
              const data = await coursesResponse.json();
              if (data.courses) {
                setCourses(data.courses.map((c: any) => ({
                  id: c.id,
                  title: c.title,
                  description: c.description || '',
                  instructor: c.instructor || 'Unknown',
                  students: c.students || c.studentCount || 0,
                  rating: c.rating || 0,
                  reviews: c.reviews || 0,
                  price: c.price || 0,
                  originalPrice: c.originalPrice || null,
                  status: c.status || 'draft',
                  category: c.category || 'Development',
                  level: c.level || 'Beginner',
                  duration: c.duration || '0h 00m',
                  image: c.image || '',
                  lessons: c.modules?.reduce((acc: number, m: any) => acc + (m.lessons?.length || 0), 0) || 0,
                  modules: c.modules || [],
                  skills: c.skills || [],
                })));
              }
              setShowEditModal(false);
              setEditingCourse(null);
            }
          } catch (error) {
            console.error('Failed to update course:', error);
          }
        }}
      />

      {/* View Course Modal */}
      {showViewModal && viewingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowViewModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden z-10 flex flex-col">
            {/* Header */}
            <div className="relative h-48 bg-gradient-to-br from-orange-400 to-amber-300 flex-shrink-0">
              <button 
                onClick={() => setShowViewModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-white/90 text-gray-700">
                        {viewingCourse.category}
                      </Badge>
                      <button
                        onClick={() => {
                          const updated = { ...viewingCourse, status: viewingCourse.status === 'published' ? 'draft' : 'published' };
                          setViewingCourse(updated);
                          setLocalCourses(prev => prev.map(c => c.id === updated.id ? updated : c));
                        }}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                          viewingCourse.status === 'published' 
                            ? "bg-green-500 text-white hover:bg-green-600" 
                            : "bg-yellow-500 text-white hover:bg-yellow-600"
                        )}
                      >
                        {viewingCourse.status}
                      </button>
                    </div>
                    <h2 className="text-2xl font-bold text-white">{viewingCourse.title}</h2>
                    <p className="text-white/80 mt-1">by {viewingCourse.instructor}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">MWK {viewingCourse.price?.toLocaleString() || '0'}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-yellow-300">★</span>
                      <span className="text-white font-medium">{viewingCourse.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-border flex-shrink-0">
              {(['overview', 'lessons', 'students', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-3 font-medium transition-colors capitalize",
                    activeTab === tab 
                      ? "text-orange-500 border-b-2 border-orange-500" 
                      : "text-gray-500 dark:text-muted-foreground hover:text-gray-700 dark:hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-gray-50 dark:bg-secondary rounded-xl p-4 text-center">
                      <Users className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingCourse.students.toLocaleString()}</p>
                      <p className="text-sm text-gray-500 dark:text-muted-foreground">Students</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-secondary rounded-xl p-4 text-center">
                      <BookOpenCheck className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingCourse.lessons}</p>
                      <p className="text-sm text-gray-500 dark:text-muted-foreground">Lessons</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-secondary rounded-xl p-4 text-center">
                      <Clock className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingCourse.duration}</p>
                      <p className="text-sm text-gray-500 dark:text-muted-foreground">Duration</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-secondary rounded-xl p-4 text-center">
                      <Trophy className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingCourse.rating}</p>
                      <p className="text-sm text-gray-500 dark:text-muted-foreground">Rating</p>
                    </div>
                  </div>

                  {/* Course Description */}
                  <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground mb-3">Course Description</h3>
                    <p className="text-gray-600 dark:text-muted-foreground leading-relaxed">
                      This comprehensive course covers everything you need to know about {viewingCourse.title.toLowerCase()}. 
                      Designed for both beginners and advanced learners, this course provides hands-on experience with real-world projects 
                      and practical exercises. By the end of this course, you will have mastered the core concepts and be ready to 
                      apply your skills in professional environments.
                    </p>
                  </div>

                  {/* What You'll Learn */}
                  <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground mb-3">What You'll Learn</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        'Understand core concepts and fundamentals',
                        'Build real-world projects from scratch',
                        'Apply best practices and design patterns',
                        'Debug and troubleshoot common issues',
                        'Optimize performance and scalability',
                        'Deploy applications to production'
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-600 dark:text-muted-foreground text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {[
                        'Basic understanding of programming concepts',
                        'A computer with internet access',
                        'Willingness to learn and practice'
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600 dark:text-muted-foreground text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'lessons' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground">Course Curriculum</h3>
                    <Badge variant="secondary">{viewingCourse.lessons} lessons</Badge>
                  </div>
                  {[
                    { id: 1, title: 'Introduction to the Course', duration: '15:30', type: 'video', free: true },
                    { id: 2, title: 'Setting Up Your Environment', duration: '22:45', type: 'video', free: true },
                    { id: 3, title: 'Core Concepts Explained', duration: '35:20', type: 'video', free: false },
                    { id: 4, title: 'Hands-on Practice Session', duration: '45:00', type: 'exercise', free: false },
                    { id: 5, title: 'Building Your First Project', duration: '58:15', type: 'video', free: false },
                    { id: 6, title: 'Advanced Techniques', duration: '42:30', type: 'video', free: false },
                    { id: 7, title: 'Quiz: Test Your Knowledge', duration: '20:00', type: 'quiz', free: false },
                    { id: 8, title: 'Real-world Case Study', duration: '38:45', type: 'video', free: false },
                  ].map((lesson, index) => (
                    <div 
                      key={lesson.id}
                      className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-secondary rounded-xl hover:bg-gray-100 dark:hover:bg-secondary/80 transition-colors cursor-pointer group"
                    >
                      <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-500 font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900 dark:text-foreground truncate">{lesson.title}</p>
                          {lesson.free && (
                            <Badge variant="secondary" className="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 text-xs">
                              Free
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-gray-500 dark:text-muted-foreground flex items-center gap-1">
                            {lesson.type === 'video' && <Play className="w-3 h-3" />}
                            {lesson.type === 'exercise' && <Edit className="w-3 h-3" />}
                            {lesson.type === 'quiz' && <BookOpenCheck className="w-3 h-3" />}
                            {lesson.duration}
                          </span>
                          <span className="text-xs text-gray-400 capitalize">{lesson.type}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'students' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground">Enrolled Students</h3>
                    <Badge variant="secondary">{viewingCourse.students.toLocaleString()} students</Badge>
                  </div>
                  {viewingCourse.students > 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <Users className="w-12 h-12 text-gray-300 dark:text-muted-foreground mb-3" />
                      <p className="text-gray-500 dark:text-muted-foreground mb-1">{viewingCourse.students.toLocaleString()} students enrolled</p>
                      <p className="text-sm text-gray-400 dark:text-muted-foreground">Student details will be shown here</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <Users className="w-12 h-12 text-gray-300 dark:text-muted-foreground mb-3" />
                      <p className="text-gray-500 dark:text-muted-foreground mb-1">No students enrolled yet</p>
                      <p className="text-sm text-gray-400 dark:text-muted-foreground">Students will appear here once they enroll</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-foreground">Student Reviews</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★</span>
                      <span className="font-bold text-gray-900 dark:text-foreground">{viewingCourse.rating}</span>
                      <span className="text-sm text-gray-500 dark:text-muted-foreground">({viewingCourse.reviews} reviews)</span>
                    </div>
                  </div>
                  {viewingCourse.reviews > 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <Star className="w-12 h-12 text-gray-300 dark:text-muted-foreground mb-3" />
                      <p className="text-gray-500 dark:text-muted-foreground mb-1">{viewingCourse.reviews} reviews</p>
                      <p className="text-sm text-gray-400 dark:text-muted-foreground">Review details will be shown here</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <Star className="w-12 h-12 text-gray-300 dark:text-muted-foreground mb-3" />
                      <p className="text-gray-500 dark:text-muted-foreground mb-1">No reviews yet</p>
                      <p className="text-sm text-gray-400 dark:text-muted-foreground">Reviews will appear here once students leave feedback</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex gap-3 p-4 border-t border-gray-200 dark:border-border flex-shrink-0">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setViewingCourse(null);
                  setShowViewModal(false);
                  setEditingCourse(viewingCourse);
                  setShowEditModal(true);
                }}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Course
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Types for Lessons Page
type ContentType = 'topic' | 'assignment' | 'quiz' | 'material' | 'question';
type MaterialType = 'drive' | 'youtube' | 'upload' | 'link' | 'create';

interface Question {
  id: number;
  text: string;
  type: 'multiple' | 'true-false' | 'short';
  options?: string[];
  correctAnswer: string;
  points: number;
}

interface ContentItem {
  id: number;
  type: ContentType;
  title: string;
  description?: string;
  createdAt: string;
  status: 'published' | 'draft';
  order: number;
  // Topic specific
  isExpanded?: boolean;
  items?: ContentItem[];
  // Assignment specific
  dueDate?: string;
  maxScore?: number;
  instructions?: string;
  // Quiz specific
  questions?: Question[];
  timeLimit?: number;
  attempts?: number;
  // Material specific
  materialType?: MaterialType;
  url?: string;
  fileName?: string;
  fileSize?: string;
}

// Lessons Page Component - Connected to Database
function LessonsPage() {
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [modules, setModules] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addModalType, setAddModalType] = useState<'module' | 'lesson'>('module');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    videoUrl: '',
    type: 'video',
  });

  // Fetch courses on mount
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses');
        const data = await response.json();
        if (data.courses && data.courses.length > 0) {
          setCourses(data.courses.map((c: any) => ({ id: c.id, title: c.title })));
          setSelectedCourse(data.courses[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch courses:', error);
      }
    };
    fetchCourses();
  }, []);

  // Fetch modules when course changes
  useEffect(() => {
    if (selectedCourse) {
      fetchModules();
    }
  }, [selectedCourse]);

  const fetchModules = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/modules?courseId=${selectedCourse}`);
      const data = await response.json();
      if (data.modules) {
        setModules(data.modules);
      }
    } catch (error) {
      console.error('Failed to fetch modules:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleModuleExpand = (moduleId: string) => {
    setExpandedModules(prev => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  // Add Module
  const handleAddModule = async () => {
    if (!formData.title.trim() || !selectedCourse) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/modules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: selectedCourse,
          title: formData.title,
          description: formData.description,
        }),
      });

      const data = await response.json();
      if (data.module) {
        setModules(prev => [...prev, { ...data.module, lessons: [], lessonsCount: 0 }]);
        setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
        setShowAddModal(false);
      }
    } catch (error) {
      console.error('Failed to add module:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Add Lesson
  const handleAddLesson = async (moduleId: string) => {
    if (!formData.title.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId,
          title: formData.title,
          description: formData.description,
          duration: formData.duration || '0:00',
          type: formData.type,
          videoUrl: formData.videoUrl,
        }),
      });

      const data = await response.json();
      if (data.lesson) {
        setModules(prev => prev.map(m =>
          m.id === moduleId
            ? { ...m, lessons: [...(m.lessons || []), data.lesson], lessonsCount: (m.lessonsCount || 0) + 1 }
            : m
        ));
        setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
        setShowAddModal(false);
        setEditingItem(null);
      }
    } catch (error) {
      console.error('Failed to add lesson:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Module
  const handleDeleteModule = async (moduleId: string) => {
    if (!confirm('Are you sure you want to delete this module and all its lessons?')) return;

    try {
      await fetch(`/api/modules/${moduleId}`, { method: 'DELETE' });
      setModules(prev => prev.filter(m => m.id !== moduleId));
    } catch (error) {
      console.error('Failed to delete module:', error);
    }
  };

  // Delete Lesson
  const handleDeleteLesson = async (lessonId: string, moduleId: string) => {
    if (!confirm('Are you sure you want to delete this lesson?')) return;

    try {
      await fetch(`/api/lessons/${lessonId}`, { method: 'DELETE' });
      setModules(prev => prev.map(m =>
        m.id === moduleId
          ? { ...m, lessons: m.lessons.filter((l: any) => l.id !== lessonId), lessonsCount: m.lessonsCount - 1 }
          : m
      ));
    } catch (error) {
      console.error('Failed to delete lesson:', error);
    }
  };

  // Stats
  const totalModules = modules.length;
  const totalLessons = modules.reduce((sum, m) => sum + (m.lessonsCount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Lessons Management</h1>
          <p className="text-gray-500 dark:text-muted-foreground">Create and organize your course content</p>
        </div>
        <Button 
          onClick={() => {
            setAddModalType('module');
            setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
            setShowAddModal(true);
          }}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Module
        </Button>
      </div>

      {/* Course Selector & Stats */}
      <div className="bg-white dark:bg-card rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-border">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Select Course</label>
            <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="mt-1 w-full sm:w-64 px-4 py-2 bg-gray-100 dark:bg-secondary border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {courses.length === 0 ? (
                <option value="">No courses available</option>
              ) : (
                courses.map(course => (
                  <option key={course.id} value={course.id}>{course.title}</option>
                ))
              )}
            </select>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{totalModules}</p>
              <p className="text-gray-500 dark:text-muted-foreground">Modules</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{totalLessons}</p>
              <p className="text-gray-500 dark:text-muted-foreground">Lessons</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && modules.length === 0 && (
        <div className="bg-white dark:bg-card rounded-2xl p-12 shadow-sm border border-gray-100 dark:border-border text-center">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 dark:text-muted-foreground">Loading modules...</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && modules.length === 0 && selectedCourse && (
        <div className="bg-white dark:bg-card rounded-2xl p-12 shadow-sm border border-gray-100 dark:border-border text-center">
          <FolderOpen className="w-16 h-16 text-gray-300 dark:text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">No modules yet</h3>
          <p className="text-gray-500 dark:text-muted-foreground mb-4">Start by adding modules to organize your course content</p>
          <Button 
            onClick={() => {
              setAddModalType('module');
              setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
              setShowAddModal(true);
            }}
            className="bg-gradient-to-r from-orange-500 to-amber-500"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Module
          </Button>
        </div>
      )}

      {/* Modules List */}
      <div className="space-y-3">
        {modules.map((module) => (
          <div 
            key={module.id}
            className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border overflow-hidden"
          >
            {/* Module Header */}
            <div className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                <FolderOpen className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900 dark:text-foreground truncate">{module.title}</h3>
                  <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-secondary">
                    {module.lessonsCount || 0} lessons
                  </Badge>
                </div>
                {module.description && (
                  <p className="text-sm text-gray-500 dark:text-muted-foreground truncate">{module.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setEditingItem({ type: 'lesson', moduleId: module.id });
                    setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
                    setShowAddModal(true);
                    setAddModalType('lesson');
                  }}
                  title="Add Lesson"
                >
                  <Plus className="w-4 h-4" />
                </Button>
                {module.lessonsCount > 0 && (
                  <button
                    onClick={() => toggleModuleExpand(module.id)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg transition-colors"
                  >
                    <ChevronDown className={cn(
                      "w-5 h-5 transition-transform",
                      expandedModules.has(module.id) && "rotate-180"
                    )} />
                  </button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-500 hover:text-red-600"
                  onClick={() => handleDeleteModule(module.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Lessons List (Nested) */}
            {expandedModules.has(module.id) && module.lessons && module.lessons.length > 0 && (
              <div className="border-t border-gray-100 dark:border-border bg-gray-50/50 dark:bg-secondary/20 p-3 space-y-2">
                {module.lessons.map((lesson: any) => (
                  <div 
                    key={lesson.id}
                    className="flex items-center gap-3 p-3 bg-white dark:bg-card rounded-xl border border-gray-100 dark:border-border"
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      lesson.type === 'video' ? "bg-gradient-to-br from-purple-500 to-pink-500" :
                      lesson.type === 'article' ? "bg-gradient-to-br from-blue-500 to-indigo-500" :
                      lesson.type === 'quiz' ? "bg-gradient-to-br from-green-500 to-emerald-500" :
                      "bg-gradient-to-br from-gray-500 to-gray-600"
                    )}>
                      {lesson.type === 'video' ? (
                        <Video className="w-4 h-4 text-white" />
                      ) : lesson.type === 'article' ? (
                        <FileText className="w-4 h-4 text-white" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-foreground truncate text-sm">{lesson.title}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-muted-foreground">
                        <span className="capitalize">{lesson.type}</span>
                        <span>{lesson.duration || '0:00'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="w-8 h-8 text-red-500"
                        onClick={() => handleDeleteLesson(lesson.id, module.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => {
            setShowAddModal(false);
            setEditingItem(null);
            setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
          }} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-lg z-10">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 dark:border-border flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">
                Add {addModalType === 'module' ? 'Module' : 'Lesson'}
              </h2>
              <button onClick={() => {
                setShowAddModal(false);
                setEditingItem(null);
                setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
              }} className="p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">
                  Title <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder={addModalType === 'module' ? 'Module title' : 'Lesson title'}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[80px]"
                  placeholder="Brief description..."
                />
              </div>

              {addModalType === 'lesson' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Type</label>
                      <select 
                        value={formData.type}
                        onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                        className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="video">Video</option>
                        <option value="article">Article</option>
                        <option value="quiz">Quiz</option>
                        <option value="project">Project</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Duration</label>
                      <input 
                        type="text" 
                        value={formData.duration}
                        onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                        className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="e.g., 10:30"
                      />
                    </div>
                  </div>

                  {formData.type === 'video' && (
                    <div>
                      <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Video URL</label>
                      <input 
                        type="url" 
                        value={formData.videoUrl}
                        onChange={(e) => setFormData(prev => ({ ...prev, videoUrl: e.target.value }))}
                        className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="https://..."
                      />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 dark:border-border flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => {
                  setShowAddModal(false);
                  setEditingItem(null);
                  setFormData({ title: '', description: '', duration: '', videoUrl: '', type: 'video' });
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500"
                onClick={() => {
                  if (addModalType === 'module') {
                    handleAddModule();
                  } else if (editingItem?.moduleId) {
                    handleAddLesson(editingItem.moduleId);
                  }
                }}
                disabled={!formData.title.trim() || isLoading}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  `Add ${addModalType === 'module' ? 'Module' : 'Lesson'}`
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Students Page Component
function StudentsPage({ onMessageStudent }: { onMessageStudent?: (studentId: string) => void } = {}) {
  const [students, setStudents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [viewingStudent, setViewingStudent] = useState<any>(null);
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    password: '',
  });

  // Fetch students from API
  useEffect(() => {
    const fetchStudents = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/users?role=user');
        const data = await response.json();
        if (data.users) {
          setStudents(data.users);
        }
      } catch (error) {
        console.error('Failed to fetch students:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStudents();
  }, []);

  // Filter students by search query
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.coursesEnrolled > 0).length;
  const totalEnrollments = students.reduce((sum, s) => sum + s.coursesEnrolled, 0);
  const avgProgress = students.length > 0 
    ? Math.round(students.reduce((sum, s) => sum + s.averageProgress, 0) / students.length) 
    : 0;

  // Add student
  const handleAddStudent = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newStudent.name,
          email: newStudent.email,
          password: newStudent.password || 'password123',
          role: 'user',
        }),
      });
      
      const data = await response.json();
      if (data.user) {
        setStudents([data.user, ...students]);
      }
      
      setNewStudent({ name: '', email: '', password: '' });
      setShowAddModal(false);
    } catch (error) {
      console.error('Failed to add student:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Edit student
  const handleEditStudent = async () => {
    if (!editingStudent) return;
    
    try {
      await fetch(`/api/users/${editingStudent.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editingStudent.name,
          email: editingStudent.email,
          avatar: editingStudent.avatar,
        }),
      });
      
      setStudents(students.map(s => 
        s.id === editingStudent.id ? { ...s, ...editingStudent } : s
      ));
    } catch (error) {
      console.error('Failed to update student:', error);
    }
    
    setEditingStudent(null);
    setShowEditModal(false);
  };

  // Delete student
  const handleDeleteStudent = async (id: string) => {
    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      setStudents(students.filter(s => s.id !== id));
    } catch (error) {
      console.error('Failed to delete student:', error);
    }
    setShowDeleteConfirm(null);
  };

  // View student details
  const handleViewStudent = async (student: any) => {
    try {
      const response = await fetch(`/api/users/${student.id}`);
      const data = await response.json();
      if (data.user) {
        setViewingStudent(data.user);
        setShowViewModal(true);
      }
    } catch (error) {
      console.error('Failed to fetch student details:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Students Management</h1>
          <p className="text-gray-500 dark:text-muted-foreground">View and manage all enrolled students</p>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Student
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
              <Users className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{totalStudents}</p>
              <p className="text-xs text-gray-500 dark:text-muted-foreground">Total Students</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{activeStudents}</p>
              <p className="text-xs text-gray-500 dark:text-muted-foreground">Active Students</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{totalEnrollments}</p>
              <p className="text-xs text-gray-500 dark:text-muted-foreground">Total Enrollments</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-card rounded-xl p-4 shadow-sm border border-gray-100 dark:border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{avgProgress}%</p>
              <p className="text-xs text-gray-500 dark:text-muted-foreground">Avg Progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white dark:bg-card rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search students by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-secondary border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500 dark:text-muted-foreground">Loading students...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 dark:text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">No students found</h3>
            <p className="text-gray-500 dark:text-muted-foreground mb-4">
              {searchQuery ? 'Try adjusting your search' : 'Add your first student to get started'}
            </p>
            {!searchQuery && (
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-secondary/50">
                <tr>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Student</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden sm:table-cell">Courses</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Progress</th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground hidden md:table-cell">Join Date</th>
                  <th className="text-right py-4 px-6 text-sm font-medium text-gray-500 dark:text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-gray-50 dark:border-border hover:bg-gray-50 dark:hover:bg-secondary/50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                            {student.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-foreground">{student.name}</p>
                          <p className="text-sm text-gray-500 dark:text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden sm:table-cell">
                      <Badge variant="secondary">{student.coursesEnrolled || 0} enrolled</Badge>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Progress value={student.averageProgress || 0} className="w-20 h-2" />
                        <span className="text-sm text-gray-500 dark:text-muted-foreground">{student.averageProgress || 0}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500 dark:text-muted-foreground hidden md:table-cell">
                      {student.joinDate}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-orange-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/20"
                          onClick={() => onMessageStudent?.(student.id)}
                          title="Send message"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewStudent(student)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setEditingStudent(student);
                            setShowEditModal(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600"
                          onClick={() => setShowDeleteConfirm(student.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-md z-10">
            <div className="p-6 border-b border-gray-200 dark:border-border">
              <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Add New Student</h2>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">Create a new student account</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  value={newStudent.name}
                  onChange={(e) => setNewStudent(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter student name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                  Email <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email" 
                  value={newStudent.email}
                  onChange={(e) => setNewStudent(prev => ({ ...prev, email: e.target.value }))}
                  className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="student@example.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                  Password
                </label>
                <input 
                  type="password" 
                  value={newStudent.password}
                  onChange={(e) => setNewStudent(prev => ({ ...prev, password: e.target.value }))}
                  className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Leave blank for default: password123"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-border flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500" 
                onClick={handleAddStudent}
                disabled={!newStudent.name || !newStudent.email}
              >
                Add Student
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {showEditModal && editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowEditModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-md z-10">
            <div className="p-6 border-b border-gray-200 dark:border-border">
              <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Edit Student</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-center">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={editingStudent.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xl">
                    {editingStudent.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Full Name</label>
                <input 
                  type="text" 
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent((prev: any) => ({ ...prev, name: e.target.value }))}
                  className="mt-1 w-full px-4 py-2 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Email</label>
                <input 
                  type="email" 
                  value={editingStudent.email}
                  onChange={(e) => setEditingStudent((prev: any) => ({ ...prev, email: e.target.value }))}
                  className="mt-1 w-full px-4 py-2 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Avatar URL</label>
                <input 
                  type="text" 
                  value={editingStudent.avatar || ''}
                  onChange={(e) => setEditingStudent((prev: any) => ({ ...prev, avatar: e.target.value }))}
                  className="mt-1 w-full px-4 py-2 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-border flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowEditModal(false)}>
                Cancel
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500" onClick={handleEditStudent}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {showViewModal && viewingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowViewModal(false)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden z-10">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-orange-500 to-amber-500 p-6 text-white">
              <button 
                onClick={() => setShowViewModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16 ring-4 ring-white/30">
                  <AvatarImage src={viewingStudent.avatar} />
                  <AvatarFallback className="bg-white/20 text-white text-xl">
                    {viewingStudent.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-bold">{viewingStudent.name}</h2>
                  <p className="text-white/80">{viewingStudent.email}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-white/20 text-white border-0">
                      <Trophy className="w-3 h-3 mr-1" />
                      {viewingStudent.points?.toLocaleString() || 0} Points
                    </Badge>
                    <Badge className="bg-white/20 text-white border-0">
                      Level {viewingStudent.level || 1}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-secondary/50">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingStudent.coursesEnrolled || 0}</p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Enrolled</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingStudent.completedCourses || 0}</p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingStudent.certificatesEarned || 0}</p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Certificates</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{viewingStudent.averageProgress || 0}%</p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">Progress</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[40vh]">
              {/* Enrolled Courses */}
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-foreground mb-3">Enrolled Courses</h3>
                {viewingStudent.enrolledCourses?.length > 0 ? (
                  <div className="space-y-3">
                    {viewingStudent.enrolledCourses.map((course: any) => (
                      <div key={course.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-secondary rounded-xl">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-amber-300 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-6 h-6 text-white/50" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-foreground truncate">{course.title}</p>
                          <p className="text-xs text-gray-500 dark:text-muted-foreground">{course.category}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={course.progress} className="w-16 h-2" />
                          <span className="text-sm font-medium text-gray-900 dark:text-foreground">{course.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 dark:bg-secondary rounded-xl">
                    <BookOpen className="w-10 h-10 text-gray-300 dark:text-muted-foreground mx-auto mb-2" />
                    <p className="text-gray-500 dark:text-muted-foreground">No courses enrolled yet</p>
                  </div>
                )}
              </div>

              {/* Certificates */}
              {viewingStudent.certificates?.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-3">Certificates Earned</h3>
                  <div className="space-y-2">
                    {viewingStudent.certificates.map((cert: any) => (
                      <div key={cert.id} className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-xl">
                        <Award className="w-5 h-5 text-green-500" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-foreground">{cert.courseTitle}</p>
                          <p className="text-xs text-gray-500 dark:text-muted-foreground">Issued: {cert.issuedAt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-border flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowViewModal(false)}>
                Close
              </Button>
              <Button 
                className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500"
                onClick={() => {
                  setShowViewModal(false);
                  setEditingStudent(viewingStudent);
                  setShowEditModal(true);
                }}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Student
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowDeleteConfirm(null)} />
          <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-sm p-6 z-10 text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-foreground mb-2">Delete Student?</h2>
            <p className="text-gray-500 dark:text-muted-foreground mb-6">This action cannot be undone. All student data will be permanently removed.</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button className="flex-1 bg-red-500 hover:bg-red-600" onClick={() => handleDeleteStudent(showDeleteConfirm)}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Instructors Page Component
function InstructorsPage() {
  const [instructors, setInstructors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInstructors = async () => {
      setIsLoading(true);
      try {
        // Get unique instructors from courses
        const response = await fetch('/api/courses');
        const data = await response.json();
        if (data.courses) {
          // Group courses by instructor
          const instructorMap = new Map<string, any>();
          data.courses.forEach((course: any) => {
            const instructorName = course.instructor || 'Unknown';
            if (!instructorMap.has(instructorName)) {
              instructorMap.set(instructorName, {
                id: instructorName.toLowerCase().replace(/\s/g, '-'),
                name: instructorName,
                email: `${instructorName.toLowerCase().replace(/\s/g, '.')}@loyalschool.com`,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${instructorName}`,
                courses: 0,
                students: 0,
                rating: 0,
                verified: true,
              });
            }
            const instructor = instructorMap.get(instructorName);
            instructor.courses += 1;
            instructor.students += course.students || course.studentCount || 0;
            instructor.rating = Math.max(instructor.rating, course.rating || 0);
          });
          setInstructors(Array.from(instructorMap.values()));
        }
      } catch (error) {
        console.error('Failed to fetch instructors:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInstructors();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-12">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Instructors Management</h1>
          <p className="text-gray-500 dark:text-muted-foreground">Manage course instructors</p>
        </div>
        <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
          <Plus className="w-4 h-4 mr-2" />
          Add Instructor
        </Button>
      </div>

      {instructors.length === 0 ? (
        <div className="bg-white dark:bg-card rounded-2xl p-12 shadow-sm border border-gray-100 dark:border-border text-center">
          <UserCheck className="w-16 h-16 text-gray-300 dark:text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">No instructors yet</h3>
          <p className="text-gray-500 dark:text-muted-foreground">Instructors will appear here when courses are created</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={instructor.avatar} />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-lg">
                      {instructor.name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900 dark:text-foreground">{instructor.name}</h3>
                      {instructor.verified && (
                        <Badge className="bg-green-500 text-white text-xs">Verified</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-muted-foreground">{instructor.email}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-border">
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-foreground">{instructor.courses}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">Courses</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-foreground">{instructor.students.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">Students</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-foreground">★ {instructor.rating.toFixed(1)}</p>
                  <p className="text-xs text-gray-500 dark:text-muted-foreground">Rating</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Leaderboard Page Component
function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/leaderboard');
        const data = await response.json();
        if (data.leaderboard) {
          setLeaderboard(data.leaderboard);
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-12">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Leaderboard</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Top performing students</p>
      </div>

      {leaderboard.length === 0 ? (
        <div className="bg-white dark:bg-card rounded-2xl p-12 shadow-sm border border-gray-100 dark:border-border text-center">
          <Trophy className="w-16 h-16 text-gray-300 dark:text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground mb-2">No students on leaderboard yet</h3>
          <p className="text-gray-500 dark:text-muted-foreground">Students will appear here as they earn points</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {leaderboard.map((user, i) => (
            <div key={user.rank || user.id} className={cn(
              "bg-white dark:bg-card rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-border flex items-center gap-4",
              i === 0 && "ring-2 ring-orange-500"
            )}>
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg",
                i === 0 ? "bg-gradient-to-br from-yellow-400 to-amber-500 text-white" :
                i === 1 ? "bg-gradient-to-br from-gray-300 to-gray-400 text-white" :
                i === 2 ? "bg-gradient-to-br from-orange-400 to-orange-500 text-white" :
                "bg-gray-100 dark:bg-secondary text-gray-600 dark:text-muted-foreground"
              )}>
                {user.rank}
              </div>
              <Avatar className="w-12 h-12">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                  {user.name.split(' ').map((n: string) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-foreground">{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-muted-foreground">{user.coursesCompleted || user.coursesEnrolled || 0} courses completed</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-orange-500">{user.points?.toLocaleString() || 0}</p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground">points</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Analytics Page Component
function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/stats');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-12">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Analytics</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Detailed platform analytics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Weekly Activity</h3>
          <div className="h-48 flex items-end justify-between gap-2">
            {stats?.weeklyActivity ? stats.weeklyActivity.map((day: any, i: number) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg"
                  style={{ height: `${(day.hours / 7) * 100}%` }}
                />
              </div>
            )) : (
              Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-gray-200 dark:bg-secondary rounded-t-lg" style={{ height: '20%' }} />
                </div>
              ))
            )}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-muted-foreground">
            {stats?.weeklyActivity ? stats.weeklyActivity.map((day: any) => (
              <span key={day.day}>{day.day}</span>
            )) : (
              ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <span key={day}>{day}</span>)
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Platform Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-secondary rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-500" />
                </div>
                <span className="text-gray-900 dark:text-foreground">Total Students</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-foreground">
                {stats?.stats?.totalStudents || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-secondary rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-green-500" />
                </div>
                <span className="text-gray-900 dark:text-foreground">Total Enrollments</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-foreground">
                {stats?.stats?.totalEnrollments || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-secondary rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-purple-500" />
                </div>
                <span className="text-gray-900 dark:text-foreground">Certificates Issued</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-foreground">
                {stats?.stats?.completedCourses || 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-secondary rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-500" />
                </div>
                <span className="text-gray-900 dark:text-foreground">Total Revenue</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-foreground">
                MWK {stats?.stats?.totalRevenue?.toLocaleString() || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Settings Page Component
function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Settings</h1>
        <p className="text-gray-500 dark:text-muted-foreground">Manage your account settings</p>
      </div>

      <div className="bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border divide-y divide-gray-100 dark:divide-border">
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Profile Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Display Name</label>
              <input 
                type="text" 
                defaultValue="Super Admin"
                className="mt-1 w-full px-4 py-2 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-muted-foreground">Email</label>
              <input 
                type="email" 
                defaultValue="admin@loyalschool.com"
                className="mt-1 w-full px-4 py-2 border border-gray-200 dark:border-border rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>
        <div className="p-6">
          <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-foreground">Dark Mode</span>
              <ThemeToggle />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-foreground">Email Notifications</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-orange-500 focus:ring-orange-500" />
            </div>
          </div>
        </div>
        <div className="p-6">
          <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

// Coming Soon Page Component
function ComingSoonPage({ page }: { page: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-white dark:bg-card rounded-2xl shadow-sm border border-gray-100 dark:border-border">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-4">
        <BookOpen className="w-10 h-10 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-foreground capitalize">{page.replace('-', ' ')}</h2>
      <p className="text-gray-500 dark:text-muted-foreground mt-2">This page is coming soon!</p>
    </div>
  );
}

// Stat Card Component
function StatCard({ title, value, change, icon: Icon, color }: { 
  title: string; 
  value: string | number; 
  change: number;
  icon: React.ComponentType<{ className?: string }>;
  color: 'orange' | 'blue' | 'green' | 'purple';
}) {
  const colorClasses = {
    orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-500',
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-500',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-500',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-500'
  };

  return (
    <div className="bg-white dark:bg-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-border">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", colorClasses[color])}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-sm font-medium",
          change >= 0 ? "text-green-500" : "text-red-500"
        )}>
          {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {change}%
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-foreground">{value}</p>
      <p className="text-sm text-gray-500 dark:text-muted-foreground">{title}</p>
    </div>
  );
}
