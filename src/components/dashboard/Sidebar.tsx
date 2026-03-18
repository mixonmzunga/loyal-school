'use client';

import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  BarChart3,
  GraduationCap,
  Award,
  MessageSquare,
  Settings,
  Crown,
  Sparkles,
  Menu,
  ChevronLeft,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useDashboardStore, NavPage } from '@/store/dashboard-store';
import { ThemeToggle } from './ThemeToggle';
import { useState } from 'react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  page: NavPage;
  protected?: boolean;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Overview', page: 'overview' },
  { icon: BookOpen, label: 'Lessons', page: 'lessons', protected: true },
  { icon: Trophy, label: 'Leaderboard', page: 'leaderboard', protected: true },
  { icon: BarChart3, label: 'Skill Graph', page: 'skill-graph', protected: true },
  { icon: GraduationCap, label: 'Courses', page: 'courses' },
  { icon: Award, label: 'Certificates', page: 'certificates', protected: true },
  { icon: MessageSquare, label: 'Messages', page: 'messages', protected: true },
  { icon: Settings, label: 'Settings', page: 'settings' },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { activePage, setActivePage, user, isAuthenticated } = useDashboardStore();
  const notifications = 3; // Mock unread count

  return (
    <>
      {/* Logo */}
      <div className="p-5 flex items-center justify-between border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/25">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-base text-foreground">Loyal School</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Learning Platform</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* User Level Card */}
      <div className="mx-4 mb-4 p-4 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-xl border border-orange-100 dark:border-orange-900/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
            Lv.{user.level}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">{user.name}</p>
            <p className="text-xs text-orange-600 dark:text-orange-400">{user.points.toLocaleString()} points</p>
          </div>
        </div>
      </div>

      {/* Menu Title */}
      <div className="px-6 mb-2">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Menu
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item, index) => {
            const isLocked = item.protected && !isAuthenticated;
            return (
              <li key={item.label} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage(item.page);
                    onNavigate?.();
                  }}
                  className={cn(
                    'nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                    activePage === item.page
                      ? 'active text-orange-600 dark:text-orange-400'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50',
                    isLocked && 'opacity-70'
                  )}
                >
                  <item.icon className={cn(
                    'w-5 h-5 transition-transform duration-200',
                    activePage === item.page && 'scale-110'
                  )} />
                  <span className="flex-1">{item.label}</span>
                  {isLocked && (
                    <Lock className="w-4 h-4 text-orange-500" />
                  )}
                  {item.page === 'messages' && notifications > 0 && !isLocked && (
                    <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-bounce-in">
                      {notifications}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Premium Upgrade Card */}
      <div className="p-4">
        <div className="orange-gradient rounded-2xl p-5 text-white relative overflow-hidden group">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-4 -translate-x-4 group-hover:scale-150 transition-transform duration-500" />
          
          {/* Animated particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 20}%`,
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
          
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="w-5 h-5 animate-wiggle" />
              <span className="font-semibold">Go Premium</span>
            </div>
            <p className="text-sm text-white/90 mb-4 leading-relaxed">
              Unlock all courses, features and get unlimited access to all content.
            </p>
            <Button className="w-full bg-white text-orange-600 hover:bg-orange-50 font-semibold rounded-xl shadow-lg transition-all duration-200 hover:scale-105 active:scale-95">
              <Sparkles className="w-4 h-4 mr-2" />
              Upgrade Now
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { sidebarCollapsed, toggleSidebar, activePage, isAuthenticated } = useDashboardStore();

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden fixed top-4 left-4 z-50 bg-background shadow-md rounded-xl border border-border"
        onClick={() => setOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex bg-sidebar border-r border-border flex-col h-screen sticky top-0 transition-all duration-300',
          sidebarCollapsed ? 'w-20' : 'w-64'
        )}
      >
        {/* Collapse Toggle */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 w-6 h-6 bg-background border border-border rounded-full flex items-center justify-center shadow-sm hover:bg-secondary transition-colors z-10"
        >
          <ChevronLeft
            className={cn(
              'w-4 h-4 text-muted-foreground transition-transform duration-300',
              sidebarCollapsed && 'rotate-180'
            )}
          />
        </button>

        {sidebarCollapsed ? (
          <div className="flex flex-col items-center py-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-lg shadow-orange-500/25 mb-4">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <nav className="flex-1 px-2 w-full mt-4">
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const isLocked = item.protected && !isAuthenticated;
                  return (
                    <li key={item.label}>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          useDashboardStore.getState().setActivePage(item.page);
                        }}
                        className={cn(
                          'flex items-center justify-center p-3 rounded-xl transition-all relative',
                          activePage === item.page
                            ? 'bg-accent text-orange-600 dark:text-orange-400'
                            : 'text-muted-foreground hover:bg-secondary',
                          isLocked && 'opacity-70'
                        )}
                        title={isLocked ? `${item.label} (Login Required)` : item.label}
                      >
                        <item.icon className="w-5 h-5" />
                        {isLocked && (
                          <Lock className="w-3 h-3 text-orange-500 absolute -bottom-0.5 -right-0.5" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        ) : (
          <SidebarContent />
        )}
      </aside>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="p-0 w-72 bg-sidebar">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col h-full">
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
