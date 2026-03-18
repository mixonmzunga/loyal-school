'use client';

import {
  X,
  Play,
  Clock,
  Users,
  Star,
  BookOpen,
  Award,
  CheckCircle,
  Lock,
  Globe,
  Captions,
  FileText,
  Download,
  ShoppingCart,
  Globe2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useDashboardStore, Course, Module } from '@/store/dashboard-store';
import { useState } from 'react';

interface CourseDetailModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onLoginClick?: () => void;
}

export function CourseDetailModal({
  course,
  isOpen,
  onClose,
  onLoginClick,
}: CourseDetailModalProps) {
  const { enrollCourse, addNotification, isAuthenticated, user } = useDashboardStore();
  const [expandedModules, setExpandedModules] = useState<string[]>([]);
  const [isEnrolling, setIsEnrolling] = useState(false);

  if (!course) return null;

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      onLoginClick?.();
      return;
    }

    setIsEnrolling(true);

    try {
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
        enrollCourse(course.id);
        addNotification({
          type: 'success',
          title: 'Successfully Enrolled! 🎓',
          message: `You've enrolled in "${course.title}". Start learning now!`,
        });
        onClose();
      } else {
        addNotification({
          type: 'error',
          title: 'Enrollment Failed',
          message: data.error || 'Could not enroll in course. Please try again.',
        });
      }
    } catch (error) {
      console.error('Enrollment error:', error);
      enrollCourse(course.id);
      addNotification({
        type: 'success',
        title: 'Successfully Enrolled! 🎓',
        message: `You've enrolled in "${course.title}". Start learning now!`,
      });
      onClose();
    }

    setIsEnrolling(false);
  };

  const totalLessons = course.modules?.reduce(
    (acc, module) => acc + (module.lessons?.length || 0),
    0
  ) || 0;

  const totalDuration = course.duration || '10h 00m';

  // Default course includes features
  const courseIncludes = [
    { icon: Clock, label: `${totalDuration} total hours`, available: true },
    { icon: BookOpen, label: `${totalLessons} lessons`, available: true },
    { icon: Globe, label: 'Full lifetime access', available: true },
    { icon: Captions, label: 'Closed captions', available: false },
    { icon: FileText, label: 'Downloadable resources', available: true },
    { icon: Award, label: 'Certificate of completion', available: true },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Visually hidden header for accessibility */}
        <DialogHeader className="sr-only">
          <DialogTitle>{course.title}</DialogTitle>
          <DialogDescription>Course details and enrollment options</DialogDescription>
        </DialogHeader>

        {/* Hero Section */}
        <div className="relative">
          <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-orange-500 to-amber-500">
            {course.image ? (
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover opacity-80"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:bg-black/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Course Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className="bg-orange-500 text-white border-0">
                  {course.category}
                </Badge>
                {course.level && (
                  <Badge variant="secondary" className="bg-white/20 text-white border-0">
                    {course.level}
                  </Badge>
                )}
                {course.isNew && (
                  <Badge className="bg-green-500 text-white border-0">
                    New
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {course.title}
              </h1>
              <p className="text-white/80 text-sm md:text-base max-w-2xl">
                {course.description || `Learn ${course.title} from expert instructors.`}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Main Content */}
          <div className="flex-1 p-6">
            {/* Instructor */}
            <div className="flex items-center gap-3 mb-6">
              <Avatar className="w-12 h-12">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`} />
                <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                  {course.instructor?.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{course.instructor}</p>
                <p className="text-sm text-muted-foreground">Instructor</p>
              </div>
            </div>

            {/* Rating & Stats */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-foreground">{course.rating}</span>
                <span className="text-muted-foreground">({course.reviews?.toLocaleString()} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{course.students?.toLocaleString()} students</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Globe2 className="w-4 h-4" />
                <span>English</span>
              </div>
            </div>

            {/* Course Modules */}
            {course.modules && course.modules.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Course Content
                </h2>
                <div className="space-y-2">
                  {course.modules.map((module, index) => (
                    <div
                      key={module.id}
                      className="border border-border rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleModule(module.id)}
                        className="w-full flex items-center justify-between p-4 bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div className="text-left">
                            <p className="font-medium text-foreground">{module.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {module.lessons?.length || 0} lessons
                            </p>
                          </div>
                        </div>
                        <Play className={cn(
                          "w-4 h-4 text-muted-foreground transition-transform",
                          expandedModules.includes(module.id) && "rotate-90"
                        )} />
                      </button>
                      {expandedModules.includes(module.id) && module.lessons && (
                        <div className="divide-y divide-border">
                          {module.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex items-center gap-3 p-3 pl-15 hover:bg-secondary/30 transition-colors"
                            >
                              <Play className="w-4 h-4 text-muted-foreground ml-4" />
                              <span className="flex-1 text-sm text-foreground">{lesson.title}</span>
                              <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Course Includes */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                This course includes:
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {courseIncludes.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center gap-3",
                      !item.available && "opacity-50"
                    )}
                  >
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{item.label}</span>
                    {item.available && (
                      <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Price Card */}
          <div className="lg:w-80 border-t lg:border-t-0 lg:border-l border-border p-6 bg-secondary/30">
            <div className="sticky top-0">
              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">
                    MWK {course.price?.toLocaleString() || '0'}
                  </span>
                  {course.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      MWK {course.originalPrice?.toLocaleString()}
                    </span>
                  )}
                </div>
                {course.originalPrice && (
                  <Badge className="mt-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0">
                    {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                  </Badge>
                )}
              </div>

              {/* Enroll Button */}
              <Button
                onClick={handleEnroll}
                disabled={isEnrolling}
                className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg shadow-orange-500/25"
              >
                {isEnrolling ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {isAuthenticated ? 'Enroll Now' : 'Login to Enroll'}
                  </>
                )}
              </Button>

              {/* Guarantee */}
              <p className="text-xs text-center text-muted-foreground mt-3">
                30-Day Money-Back Guarantee
              </p>

              {/* Features */}
              <div className="mt-6 space-y-4">
                <h3 className="font-semibold text-foreground">What you'll learn</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Build real-world projects</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Learn from industry experts</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Get a certificate of completion</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">Access on mobile and desktop</span>
                  </li>
                </ul>
              </div>

              {/* Share */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 rounded-xl">
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 rounded-xl">
                    Gift
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
