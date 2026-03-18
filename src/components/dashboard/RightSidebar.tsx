'use client';

import { Flame, Target, Trophy, TrendingUp, BookOpen, CheckCircle, Zap, Award } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useDashboardStore } from '@/store/dashboard-store';
import { useAnimatedCounter } from '@/hooks/use-dashboard';
import { useMemo } from 'react';

// Animated Counter Component
function AnimatedValue({ value, suffix = '' }: { value: number; suffix?: string }) {
  const count = useAnimatedCounter(value, 1000);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

// User Profile Card
function UserProfileCard() {
  const { user } = useDashboardStore();
  
  const levelProgress = useMemo(() => {
    return ((user.points % 500) / 500) * 100;
  }, [user.points]);

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border text-center relative overflow-hidden group transition-colors">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-transparent to-amber-50 dark:from-orange-950/20 dark:via-transparent dark:to-amber-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative">
        <div className="relative inline-block">
          <Avatar className="w-20 h-20 mx-auto mb-3 ring-4 ring-orange-100 dark:ring-orange-900 group-hover:ring-orange-200 dark:group-hover:ring-orange-800 transition-all duration-300 group-hover:scale-105">
            <AvatarImage src={user.avatar} />
            <AvatarFallback className="bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 text-xl font-bold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          {/* Level badge */}
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold shadow-lg animate-bounce-in">
            {user.level}
          </div>
        </div>
        
        <h3 className="font-bold text-foreground text-lg">{user.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{user.role}</p>
        
        {/* Level Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Level {user.level}</span>
            <span className="text-orange-500 font-medium">
              {user.points % 500}/500 XP
            </span>
          </div>
          <div className="h-2 bg-orange-50 dark:bg-orange-950/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>

        {/* Points */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 rounded-full border border-orange-100 dark:border-orange-900 group-hover:scale-105 transition-transform duration-300">
          <Trophy className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
            <AnimatedValue value={user.points} /> Points
          </span>
        </div>

        {/* Badges */}
        {user.badges.length > 0 && (
          <div className="flex justify-center gap-2 mt-3">
            {user.badges.slice(0, 3).map((badge, i) => (
              <div
                key={badge}
                className="p-1.5 bg-orange-50 dark:bg-orange-950/50 rounded-lg"
                title={badge}
              >
                <Award className="w-4 h-4 text-orange-500" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Stat Card with Animation
interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: 'up' | 'down';
  trendValue?: string;
  color?: 'orange' | 'green' | 'blue' | 'purple';
  animated?: boolean;
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  trendValue, 
  color = 'orange',
  animated = true 
}: StatCardProps) {
  const colorClasses = {
    orange: 'from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 text-orange-500 border-orange-100 dark:border-orange-900',
    green: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 text-green-500 border-green-100 dark:border-green-900',
    blue: 'from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 text-blue-500 border-blue-100 dark:border-blue-900',
    purple: 'from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30 text-purple-500 border-purple-100 dark:border-purple-900',
  };

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer relative overflow-hidden group">
      {/* Animated background */}
      <div className={cn(
        'absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300',
        colorClasses[color],
        'group-hover:opacity-50'
      )} />
      
      <div className="relative flex items-center gap-3">
        <div className={cn(
          'w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 bg-gradient-to-br',
          colorClasses[color],
          'group-hover:scale-110 group-hover:rotate-6'
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">
            {typeof value === 'number' && animated ? (
              <AnimatedValue value={value} />
            ) : (
              value
            )}
          </p>
        </div>
        {trend && trendValue && (
          <div className={cn(
            'flex items-center gap-0.5 text-xs font-medium px-2 py-1 rounded-full',
            trend === 'up' 
              ? 'text-green-500 bg-green-100 dark:bg-green-900/30' 
              : 'text-red-500 bg-red-100 dark:bg-red-900/30'
          )}>
            <TrendingUp className={cn('w-3 h-3', trend === 'down' && 'rotate-180')} />
            {trendValue}
          </div>
        )}
      </div>
    </div>
  );
}

// Weekly Streak Widget with Animation
function WeeklyStreak() {
  const { user } = useDashboardStore();
  
  const activeDays = useMemo(() => {
    const days = [];
    for (let i = 1; i <= Math.min(user.streak, 7); i++) {
      days.push(i);
    }
    return days;
  }, [user.streak]);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border relative overflow-hidden">
      {/* Animated flame effect */}
      <div className="absolute -top-4 -right-4 w-16 h-16 opacity-20">
        <Flame className="w-full h-full text-orange-500 animate-float" />
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-foreground">Weekly Streak</h4>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 dark:bg-orange-950/50 rounded-full">
          <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
          <span className="font-bold text-orange-500">
            <AnimatedValue value={user.streak} /> Days
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div key={index} className="text-center">
            <span className="text-xs text-muted-foreground mb-1 block">{day}</span>
            <div
              className={cn(
                'w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-300',
                activeDays.includes(index)
                  ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md scale-100'
                  : 'bg-secondary text-muted-foreground scale-95 opacity-60'
              )}
            >
              {activeDays.includes(index) && (
                <Flame className="w-4 h-4" />
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Motivational message */}
      <p className="text-xs text-center text-muted-foreground mt-3">
        {user.streak >= 7 
          ? '🔥 Perfect week! Keep it up!' 
          : `${7 - user.streak} more days for a perfect week!`}
      </p>
    </div>
  );
}

// Progress Summary Card
function ProgressSummary() {
  const { enrolledCourses } = useDashboardStore();
  const inProgress = enrolledCourses.filter(c => c.progress && c.progress < 100).length;
  const completed = enrolledCourses.filter(c => c.progress === 100).length;
  const total = inProgress + completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
      <h4 className="font-semibold text-foreground mb-4">Progress Summary</h4>
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-950/30 rounded-xl hover:bg-orange-100 dark:hover:bg-orange-950/50 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-orange-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-xl font-bold text-foreground">
              <AnimatedValue value={inProgress} />
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-xl hover:bg-green-100 dark:hover:bg-green-950/50 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-xl font-bold text-foreground">
              <AnimatedValue value={completed} />
            </p>
          </div>
        </div>
        
        <div className="pt-2">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-semibold text-foreground">{percentage}%</span>
          </div>
          <div className="relative h-2 bg-orange-50 dark:bg-orange-950/50 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Weekly Watch Time Chart
function WeeklyWatchTime() {
  const data = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.0 },
    { day: 'Fri', hours: 2.0 },
    { day: 'Sat', hours: 1.5 },
    { day: 'Sun', hours: 0.8 },
  ];
  
  const maxHours = Math.max(...data.map(d => d.hours), 1);
  const totalHours = data.reduce((sum, d) => sum + d.hours, 0);

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-foreground">Weekly Watch Time</h4>
        <Zap className="w-5 h-5 text-orange-500" />
      </div>
      
      <div className="flex items-end gap-2 h-32">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="flex-1 flex flex-col items-center gap-2 group"
          >
            <div 
              className="w-full rounded-t-lg relative overflow-hidden transition-all duration-300 group-hover:scale-105"
              style={{ 
                height: `${(item.hours / maxHours) * 100}%`,
                minHeight: '8px'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500 to-amber-400 opacity-80" />
              {/* Hover tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.hours}h
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{item.day}</span>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-border">
        <span className="text-2xl font-bold text-foreground">
          {totalHours.toFixed(1)}h
        </span>
        <span className="text-sm text-muted-foreground">this week</span>
      </div>
    </div>
  );
}

// Combined Right Sidebar
export function RightSidebar() {
  return (
    <aside className="w-80 bg-transparent space-y-4 p-4 h-screen sticky top-0 overflow-y-auto scrollbar-hide">
      <div className="animate-fade-in-up" style={{ animationDelay: '0ms' }}>
        <UserProfileCard />
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <StatCard icon={Flame} label="Days Streak" value={12} color="orange" />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <StatCard icon={Target} label="Goals Month" value="8/10" color="green" />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <StatCard icon={Trophy} label="Ranking" value="#24" color="blue" />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '250ms' }}>
          <StatCard icon={TrendingUp} label="Points" value="2.4K" color="purple" />
        </div>
      </div>

      <div className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <WeeklyStreak />
      </div>
      
      <div className="animate-fade-in-up" style={{ animationDelay: '350ms' }}>
        <ProgressSummary />
      </div>
      
      <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <WeeklyWatchTime />
      </div>
    </aside>
  );
}
