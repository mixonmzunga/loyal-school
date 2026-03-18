'use client';

import { BookOpen, Clock, TrendingUp, Target, Award, ChevronRight, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RecommendedCoursesSection } from './RecommendedCoursesSection';
import { useDashboardStore } from '@/store/dashboard-store';

// Weekly activity data
const weeklyActivity = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 1.5 },
  { day: 'Wed', hours: 3.0 },
  { day: 'Thu', hours: 2.0 },
  { day: 'Fri', hours: 2.5 },
  { day: 'Sat', hours: 1.0 },
  { day: 'Sun', hours: 0.5 }
];

export function OverviewPage() {
  const { user, enrolledCourses, modules, setActivePage } = useDashboardStore();

  const completedLessons = modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative">
          <h1 className="text-2xl font-bold mb-2">
            {user.id ? `Welcome back, ${user.name}! 👋` : 'Welcome to Loyal School! 🎓'}
          </h1>
          <p className="text-white/80 mb-4">
            {user.id 
              ? 'Continue your learning journey. You\'re doing great!' 
              : 'Sign in to track your progress and enroll in courses.'}
          </p>
          
          {user.id && (
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5">
                <Target className="w-4 h-4" />
                <span className="text-sm font-medium">{user.points.toLocaleString()} points</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">{user.streak} day streak</span>
              </div>
              <Badge className="bg-white/20 text-white border-0">
                Level {user.level}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{enrolledCourses.length}</p>
              <p className="text-xs text-muted-foreground">Enrolled Courses</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Award className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{completedLessons}</p>
              <p className="text-xs text-muted-foreground">Lessons Completed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">48h</p>
              <p className="text-xs text-muted-foreground">Learning Time</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-2xl p-4 border border-border hover:shadow-lg transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">85%</p>
              <p className="text-xs text-muted-foreground">Completion Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Learning Section */}
      {enrolledCourses.length > 0 && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Continue Learning</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-orange-500"
              onClick={() => setActivePage('lessons')}
            >
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <div className="divide-y divide-border">
            {enrolledCourses.slice(0, 3).map((course) => (
              <div 
                key={course.id} 
                className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{course.title}</p>
                  <p className="text-sm text-muted-foreground">{course.instructor}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Progress value={course.progress || 0} className="w-24 h-2" />
                    <span className="text-xs text-muted-foreground">{course.progress || 0}%</span>
                  </div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                  <Play className="w-4 h-4 mr-1" />
                  Resume
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weekly Activity Chart */}
      <div className="bg-card rounded-2xl border border-border p-4">
        <h2 className="font-semibold text-foreground mb-4">Your Learning Activity</h2>
        <div className="flex items-end justify-between h-32 gap-2">
          {weeklyActivity.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-orange-500 to-amber-400 rounded-t-lg hover:from-orange-600 hover:to-amber-500 transition-all cursor-pointer"
                style={{ height: `${(day.hours / 4) * 100}%` }}
                title={`${day.hours}h`}
              />
              <span className="text-xs text-muted-foreground">{day.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <RecommendedCoursesSection />
      </div>
    </div>
  );
}
