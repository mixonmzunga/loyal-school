'use client';

import { 
  Play, 
  Clock, 
  CheckCircle2, 
  Circle, 
  ChevronDown, 
  ChevronRight,
  BookOpen,
  FileText,
  HelpCircle,
  Code,
  ArrowLeft,
  PlayCircle,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboardStore, Lesson, Module } from '@/store/dashboard-store';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

// Lesson type icons
const lessonTypeIcons = {
  video: Play,
  article: FileText,
  quiz: HelpCircle,
  project: Code,
};

// Type colors
const lessonTypeColors = {
  video: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  article: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30',
  quiz: 'text-green-500 bg-green-100 dark:bg-green-900/30',
  project: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30',
};

// Module Item Component
function ModuleItem({ 
  module, 
  expanded, 
  onToggle,
  onLessonSelect,
  selectedLessonId 
}: { 
  module: Module; 
  expanded: boolean;
  onToggle: () => void;
  onLessonSelect: (lesson: Lesson) => void;
  selectedLessonId: string | null;
}) {
  const completedLessons = module.lessons.filter(l => l.completed).length;
  const totalLessons = module.lessons.length;
  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      {/* Module Header */}
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors"
      >
        <div className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
          progress === 100 
            ? 'bg-green-100 dark:bg-green-900/30 text-green-500' 
            : 'bg-orange-100 dark:bg-orange-900/30 text-orange-500'
        )}>
          {progress === 100 ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <BookOpen className="w-4 h-4" />
          )}
        </div>
        
        <div className="flex-1 text-left">
          <h3 className="font-semibold text-foreground text-sm">{module.title}</h3>
          <p className="text-xs text-muted-foreground">
            {completedLessons}/{totalLessons} lessons • {progress}% complete
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-24">
            <Progress value={progress} className="h-1.5" />
          </div>
          <ChevronDown className={cn(
            'w-5 h-5 text-muted-foreground transition-transform',
            expanded && 'rotate-180'
          )} />
        </div>
      </button>
      
      {/* Module Lessons */}
      {expanded && (
        <div className="border-t border-border">
          {module.lessons.map((lesson, index) => {
            const TypeIcon = lessonTypeIcons[lesson.type];
            const isSelected = selectedLessonId === lesson.id;
            
            return (
              <button
                key={lesson.id}
                onClick={() => onLessonSelect(lesson)}
                className={cn(
                  'w-full px-4 py-3 flex items-center gap-3 hover:bg-secondary/50 transition-colors border-b border-border last:border-b-0',
                  isSelected && 'bg-orange-50 dark:bg-orange-950/20'
                )}
              >
                <div className="w-6 text-center flex-shrink-0">
                  {lesson.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground mx-auto" />
                  )}
                </div>
                
                <div className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                  lessonTypeColors[lesson.type]
                )}>
                  <TypeIcon className="w-4 h-4" />
                </div>
                
                <div className="flex-1 text-left min-w-0">
                  <p className={cn(
                    'text-sm font-medium truncate',
                    lesson.completed ? 'text-muted-foreground' : 'text-foreground'
                  )}>
                    {lesson.title}
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-xs">{lesson.duration}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Lesson Detail View
function LessonDetail({ 
  lesson, 
  onBack,
  onComplete 
}: { 
  lesson: Lesson; 
  onBack: () => void;
  onComplete: () => void;
}) {
  const TypeIcon = lessonTypeIcons[lesson.type];
  
  return (
    <div className="h-full flex flex-col">
      {/* Video Player Area */}
      <div className="relative aspect-video bg-card rounded-2xl overflow-hidden mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 mx-auto cursor-pointer hover:bg-white/20 transition-colors group">
              <PlayCircle className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-white/80 text-sm">Click to play lesson</p>
          </div>
        </div>
        
        {/* Lesson type badge */}
        <div className="absolute top-4 left-4">
          <div className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5',
            lessonTypeColors[lesson.type]
          )}>
            <TypeIcon className="w-3.5 h-3.5" />
            {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}
          </div>
        </div>
        
        {/* Duration badge */}
        <div className="absolute top-4 right-4">
          <div className="px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {lesson.duration}
          </div>
        </div>
      </div>
      
      {/* Lesson Info */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to course
          </Button>
        </div>
        
        <h1 className="text-xl font-bold text-foreground mb-2">{lesson.title}</h1>
        <p className="text-muted-foreground mb-6">{lesson.description}</p>
        
        {/* Resources Section */}
        {lesson.resources && lesson.resources.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-3">Resources</h3>
            <div className="space-y-2">
              {lesson.resources.map((resource, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors cursor-pointer"
                >
                  <FileText className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-foreground">{resource.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Complete Button */}
        <div className="pt-4 border-t border-border">
          {lesson.completed ? (
            <div className="flex items-center gap-2 text-green-500">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">Lesson completed!</span>
            </div>
          ) : (
            <Button
              onClick={onComplete}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 rounded-xl h-12"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Mark as Complete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Course Selection View
function CourseSelection({ 
  courses, 
  onSelectCourse 
}: { 
  courses: ReturnType<typeof useDashboardStore>['enrolledCourses'];
  onSelectCourse: (courseId: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-muted-foreground">Select a course to view lessons</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {courses.map((course) => (
          <button
            key={course.id}
            onClick={() => onSelectCourse(course.id)}
            className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left group"
          >
            <div className="relative aspect-video">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-xs text-white/80 font-medium">{course.category}</span>
                <h3 className="text-white font-semibold line-clamp-1">{course.title}</h3>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground">{course.instructor}</span>
                <span className="text-xs font-medium text-orange-500">{course.progress || 0}%</span>
              </div>
              <Progress value={course.progress || 0} className="h-2 mb-3" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {course.duration}
                </span>
                <span className="text-xs text-orange-500 font-medium group-hover:translate-x-1 transition-transform">
                  Continue →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {courses.length === 0 && (
        <div className="bg-card rounded-2xl p-8 border border-border text-center">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">No enrolled courses</h3>
          <p className="text-sm text-muted-foreground">Enroll in a course to start learning!</p>
        </div>
      )}
    </div>
  );
}

// Main Lessons Page Component
export function LessonsPage() {
  const { 
    enrolledCourses, 
    selectedCourseId, 
    setSelectedCourseId,
    selectedLessonId,
    setSelectedLessonId,
    getCourseModules,
    modules,
    completeLesson,
    addNotification
  } = useDashboardStore();
  
  const [expandedModules, setExpandedModules] = useState<string[]>([]);
  
  const selectedCourse = enrolledCourses.find(c => c.id === selectedCourseId);
  const courseModules = selectedCourseId ? getCourseModules(selectedCourseId) : [];
  const selectedLesson = modules
    .flatMap(m => m.lessons)
    .find(l => l.id === selectedLessonId);
  
  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    // Expand first module by default
    const firstModule = getCourseModules(courseId)[0];
    if (firstModule) {
      setExpandedModules([firstModule.id]);
    }
  };
  
  const handleToggleModule = (moduleId: string) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };
  
  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
  };
  
  const handleCompleteLesson = () => {
    if (selectedLessonId) {
      completeLesson(selectedLessonId);
      addNotification({
        type: 'success',
        title: 'Lesson Completed! 🎉',
        message: 'Great job! Keep up the good work!',
      });
    }
  };
  
  const handleBackToCourse = () => {
    setSelectedLessonId(null);
  };
  
  const handleBackToCourses = () => {
    setSelectedCourseId(null);
    setSelectedLessonId(null);
  };
  
  // Course Selection View
  if (!selectedCourseId) {
    return <CourseSelection courses={enrolledCourses} onSelectCourse={handleSelectCourse} />;
  }
  
  // Lesson Detail View
  if (selectedLesson) {
    return (
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Main Content - Video */}
        <div className="flex-1">
          <LessonDetail 
            lesson={selectedLesson} 
            onBack={handleBackToCourse}
            onComplete={handleCompleteLesson}
          />
        </div>
        
        {/* Sidebar - Course Content */}
        <div className="w-full xl:w-80 flex-shrink-0">
          <div className="bg-card rounded-2xl border border-border p-4 sticky top-4">
            <h3 className="font-semibold text-foreground mb-4">Course Content</h3>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
              {courseModules.map((module) => (
                <ModuleItem
                  key={module.id}
                  module={module}
                  expanded={expandedModules.includes(module.id)}
                  onToggle={() => handleToggleModule(module.id)}
                  onLessonSelect={handleSelectLesson}
                  selectedLessonId={selectedLessonId}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // Course Modules View
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBackToCourses}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          All Courses
        </Button>
      </div>
      
      {selectedCourse && (
        <div className="flex flex-col md:flex-row gap-6">
          {/* Course Info */}
          <div className="md:w-1/3">
            <div className="bg-card rounded-2xl overflow-hidden border border-border">
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="w-full aspect-video object-cover"
              />
              <div className="p-4">
                <span className="text-xs text-orange-500 font-medium">{selectedCourse.category}</span>
                <h2 className="text-lg font-bold text-foreground mt-1 mb-2">{selectedCourse.title}</h2>
                <p className="text-sm text-muted-foreground mb-4">{selectedCourse.instructor}</p>
                
                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">{selectedCourse.progress || 0}%</span>
                  </div>
                  <Progress value={selectedCourse.progress || 0} className="h-2" />
                </div>
                
                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedCourse.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    {courseModules.reduce((acc, m) => acc + m.lessons.length, 0)} lessons
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Modules List */}
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-4">Course Content</h3>
            <div className="space-y-3">
              {courseModules.map((module, index) => (
                <div key={module.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <ModuleItem
                    module={module}
                    expanded={expandedModules.includes(module.id)}
                    onToggle={() => handleToggleModule(module.id)}
                    onLessonSelect={handleSelectLesson}
                    selectedLessonId={selectedLessonId}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
