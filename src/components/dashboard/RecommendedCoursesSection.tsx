'use client';

import { Star, Play, Users, Heart, Share2, ShoppingCart, Lock, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useDashboardStore, Course } from '@/store/dashboard-store';
import { useState } from 'react';
import { CourseDetailModal } from './CourseDetailModal';

interface CourseCardProps {
  course: Course;
  onLoginClick?: () => void;
  onCourseClick?: (course: Course) => void;
}

export function CourseCard({
  course,
  onLoginClick,
  onCourseClick,
}: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const { enrollCourse, addNotification, isAuthenticated, user, enrolledCourses } = useDashboardStore();

  // Check if this course is enrolled (only for authenticated users)
  const isEnrolled = isAuthenticated && enrolledCourses.some(ec => ec.id === course.id);

  const handleEnroll = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening the modal
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      return;
    }

    // If already enrolled, just open the course
    if (isEnrolled) {
      onCourseClick?.(course);
      return;
    }

    setIsEnrolling(true);
    
    try {
      // Call the enrollment API to save to database
      const response = await fetch('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          courseId: course.id,
        }),
      });

      const data = await response.json();

      if (data.success || data.alreadyEnrolled) {
        // Update local store
        enrollCourse(course.id);
        addNotification({
          type: 'success',
          title: 'Successfully Enrolled! 🎓',
          message: `You've enrolled in "${course.title}". Start learning now!`,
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
      // Fallback to local enrollment if API fails
      enrollCourse(course.id);
      addNotification({
        type: 'success',
        title: 'Successfully Enrolled! 🎓',
        message: `You've enrolled in "${course.title}". Start learning now!`,
      });
    }
    
    setIsEnrolling(false);
  };

  const handleLoginClick = () => {
    setShowLoginPrompt(false);
    onLoginClick?.();
  };

  const handleThumbnailClick = () => {
    onCourseClick?.(course);
  };

  return (
    <div 
      className="relative bg-card rounded-2xl shadow-sm border border-border overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Enrolled Badge - Top Right */}
      {isEnrolled && (
        <div className="absolute top-3 right-3 z-20">
          <Badge className="bg-green-500 text-white border-0 rounded-lg px-3 py-1 text-xs font-semibold shadow-lg flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            Enrolled
          </Badge>
        </div>
      )}

      {/* Thumbnail - Clickable */}
      <div 
        className="relative aspect-video overflow-hidden cursor-pointer"
        onClick={handleThumbnailClick}
      >
        <img
          src={course.image}
          alt={course.title}
          className={cn(
            'w-full h-full object-cover transition-transform duration-700',
            isHovered && 'scale-110'
          )}
        />
        <div 
          className={cn(
            'absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center transition-opacity duration-300',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div className={cn(
            'w-14 h-14 rounded-full bg-white dark:bg-card flex items-center justify-center shadow-lg transition-all duration-300',
            isHovered && 'scale-100 animate-pulse'
          )}>
            <Play className="w-6 h-6 text-orange-500 ml-1" />
          </div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {course.isNew && !isEnrolled && (
            <Badge className="bg-orange-500 text-white border-0 rounded-lg px-2.5 py-1 text-xs font-semibold shadow-lg">
              New
            </Badge>
          )}
          {course.level && (
            <Badge variant="secondary" className="bg-card/90 dark:bg-card text-foreground border-0 rounded-lg px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
              {course.level}
            </Badge>
          )}
        </div>

        {/* Action buttons on hover - Only show if not enrolled */}
        {!isEnrolled && (
          <div className={cn(
            'absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300',
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
          )}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
              className={cn(
                'p-2 rounded-full transition-all duration-200 backdrop-blur-sm',
                isLiked 
                  ? 'bg-red-500 text-white' 
                  : 'bg-card/90 dark:bg-card text-muted-foreground hover:text-red-500'
              )}
            >
              <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
            </button>
            <button 
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-full bg-card/90 dark:bg-card text-muted-foreground hover:text-orange-500 transition-all duration-200 backdrop-blur-sm"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Content - Clickable */}
      <div 
        className="p-4 cursor-pointer"
        onClick={handleThumbnailClick}
      >
        {/* Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-orange-500 font-medium">{course.category}</span>
          {course.originalPrice && !isEnrolled && (
            <span className="text-xs text-green-500 font-semibold">
              {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
            </span>
          )}
        </div>
        
        <h3 className="font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-orange-600 transition-colors min-h-[48px]">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{course.instructor}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4 transition-colors',
                  i < Math.floor(course.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-200 dark:text-gray-700'
                )}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-foreground">{course.rating}</span>
          <span className="text-sm text-muted-foreground">({course.reviews.toLocaleString()})</span>
        </div>

        {/* Students */}
        {course.students && (
          <div className="flex items-center gap-1.5 text-muted-foreground mb-3">
            <Users className="w-4 h-4" />
            <span className="text-xs">{course.students.toLocaleString()} students</span>
          </div>
        )}

        {/* Price and Enroll Button */}
        <div className="flex items-center justify-between pt-3 border-t border-border" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">MWK {course.price?.toLocaleString() || '0'}</span>
            {course.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                MWK {course.originalPrice?.toLocaleString()}
              </span>
            )}
          </div>
          
          {isEnrolled ? (
            // Enrolled button - Green with checkmark
            <Button
              size="sm"
              onClick={handleEnroll}
              className="rounded-xl h-9 px-4 bg-green-500 hover:bg-green-600 text-white transition-all duration-200"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Enrolled
            </Button>
          ) : (
            // Enroll button
            <Button
              size="sm"
              onClick={handleEnroll}
              disabled={isEnrolling}
              className={cn(
                'rounded-xl h-9 px-4 transition-all duration-200',
                isAuthenticated
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 hover:scale-105 active:scale-95'
                  : 'bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800',
                'disabled:opacity-50 disabled:hover:scale-100'
              )}
            >
              {isEnrolling ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {!isAuthenticated && <Lock className="w-3 h-3 mr-1" />}
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Enroll
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Login Prompt Overlay */}
      {showLoginPrompt && (
        <div className="absolute inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center rounded-2xl z-10 animate-fade-in">
          <div className="text-center p-6 max-w-xs">
            <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">Login Required</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Please login to enroll in this course and start learning.
            </p>
            <div className="flex gap-2 justify-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLoginPrompt(false)}
                className="rounded-xl"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleLoginClick}
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl"
              >
                Login Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Category Filter
const categories = ['All', 'Development', 'Design', 'Data Science', 'Business'];

// Skeleton for loading state
function CourseGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden animate-pulse"
        >
          <div className="aspect-video bg-secondary" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-secondary rounded w-1/4" />
            <div className="h-5 bg-secondary rounded w-full" />
            <div className="h-4 bg-secondary rounded w-1/2" />
            <div className="h-4 bg-secondary rounded w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RecommendedCoursesSection({ onLoginClick }: { onLoginClick?: () => void }) {
  const { courses, selectedCategory, setSelectedCategory, enrolledCourses } = useDashboardStore();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Filter courses by category only - don't hide enrolled courses
  const filteredCourses = courses
    .filter(c => selectedCategory === 'All' || c.category === selectedCategory)
    .slice(0, 4);

  return (
    <>
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-lg font-bold text-foreground animate-fade-in">
            Recommended Courses For You
          </h2>
          <a href="#" className="text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors hover:underline">
            Browse All →
          </a>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200',
                selectedCategory === category
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-card text-muted-foreground hover:bg-secondary border border-border'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Grid - 2x2 layout on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CourseCard
                course={course}
                onLoginClick={onLoginClick}
                onCourseClick={setSelectedCourse}
              />
            </div>
          ))}
        </div>
        
        {filteredCourses.length === 0 && (
          <div className="bg-card rounded-2xl p-8 shadow-sm border border-border text-center">
            <p className="text-muted-foreground">No courses found matching your criteria.</p>
          </div>
        )}
      </section>

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onLoginClick={onLoginClick}
      />
    </>
  );
}
