'use client';

import { Clock, Play, BookOpen, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useDashboardStore } from '@/store/dashboard-store';
import { useState, useEffect } from 'react';

interface ProgressCardProps {
  id: string;
  title: string;
  category: string;
  progress: number;
  lessonsCompleted: number;
  totalLessons: number;
  timeLeft: string;
  image: string;
  instructor?: string;
}

export function ProgressCard({
  id,
  title,
  category,
  progress,
  lessonsCompleted,
  totalLessons,
  timeLeft,
  image,
  instructor,
}: ProgressCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const { updateProgress, addNotification } = useDashboardStore();

  // Animate progress on mount
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 300);
    return () => clearTimeout(timeout);
  }, [progress]);

  const handleResume = () => {
    setIsPlaying(!isPlaying);
    
    if (!isPlaying) {
      // Simulate progress update
      const newProgress = Math.min(progress + 5, 100);
      updateProgress(id, newProgress);
      
      if (newProgress === 100) {
        addNotification({
          type: 'achievement',
          title: 'Course Completed! 🎉',
          message: `Congratulations on finishing "${title}"!`,
        });
      }
    }
  };

  return (
    <div 
      className="bg-card rounded-2xl p-5 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="relative w-32 h-24 rounded-xl overflow-hidden flex-shrink-0 group">
          <img
            src={image}
            alt={title}
            className={cn(
              'w-full h-full object-cover transition-transform duration-500',
              isHovered && 'scale-110'
            )}
          />
          <div 
            className={cn(
              'absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-300 cursor-pointer',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
            onClick={handleResume}
          >
            <div className={cn(
              'w-10 h-10 rounded-full bg-white dark:bg-card flex items-center justify-center transition-all duration-300',
              isHovered && 'scale-110 shadow-lg'
            )}>
              {isPlaying ? (
                <Pause className="w-5 h-5 text-orange-500" />
              ) : (
                <Play className="w-5 h-5 text-orange-500 ml-0.5" />
              )}
            </div>
          </div>
          
          {/* Progress overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/30">
            <div 
              className="h-full bg-orange-500 transition-all duration-500"
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 text-xs font-semibold rounded-full">
              {category}
            </span>
            {animatedProgress === 100 && (
              <span className="inline-block px-2 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 text-xs font-semibold rounded-full">
                ✓ Complete
              </span>
            )}
          </div>
          <h3 className="font-semibold text-foreground mb-1 truncate group-hover:text-orange-600 transition-colors">
            {title}
          </h3>
          {instructor && (
            <p className="text-xs text-muted-foreground mb-2">{instructor}</p>
          )}
          
          {/* Progress */}
          <div className="mb-2">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {lessonsCompleted}/{totalLessons} Lessons
              </span>
              <span className="font-medium text-orange-500">{Math.round(animatedProgress)}%</span>
            </div>
            <div className="relative h-2 bg-orange-50 dark:bg-orange-950/50 rounded-full overflow-hidden">
              <Progress 
                value={animatedProgress} 
                className="h-2 bg-transparent progress-bar-animated"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="text-xs">{timeLeft} left</span>
            </div>
            <Button
              size="sm"
              onClick={handleResume}
              className={cn(
                'rounded-xl h-8 px-4 transition-all duration-200',
                isPlaying 
                  ? 'bg-orange-500 text-white hover:bg-orange-600' 
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 hover:scale-105 active:scale-95'
              )}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 mr-1" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 mr-1" />
                  Resume
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContinueLearningSection() {
  const { enrolledCourses } = useDashboardStore();
  const activeCourses = enrolledCourses.filter(c => c.progress && c.progress < 100).slice(0, 2);

  if (activeCourses.length === 0) {
    return (
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Continue Learning</h2>
        </div>
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No courses in progress</p>
          <p className="text-sm text-muted-foreground">Enroll in a course to start learning!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground animate-fade-in">Continue Learning</h2>
        <a href="#" className="text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors hover:underline">
          View All →
        </a>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {activeCourses.map((course, index) => (
          <div
            key={course.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProgressCard
              id={course.id}
              title={course.title}
              category={course.category}
              progress={course.progress || 0}
              lessonsCompleted={Math.floor((course.progress || 0) / 5)}
              totalLessons={20}
              timeLeft={course.duration}
              image={course.image}
              instructor={course.instructor}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
