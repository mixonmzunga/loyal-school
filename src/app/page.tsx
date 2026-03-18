'use client';

import { useState, useEffect } from 'react';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { UserDashboard } from '@/components/dashboard/UserDashboard';
import { LoginModal } from '@/components/dashboard/LoginModal';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { TopBar } from '@/components/dashboard/TopBar';
import { RightSidebar } from '@/components/dashboard/RightSidebar';
import { NotificationToast } from '@/components/dashboard/NotificationToast';
import { OverviewPage } from '@/components/dashboard/OverviewPage';
import { LessonsPage } from '@/components/dashboard/LessonsPage';
import { LeaderboardPage } from '@/components/dashboard/LeaderboardPage';
import { SkillGraphPage } from '@/components/dashboard/SkillGraphPage';
import { RecommendedCoursesSection } from '@/components/dashboard/RecommendedCoursesSection';
import { CertificatesPage } from '@/components/dashboard/CertificatesPage';
import { MessagesPage } from '@/components/dashboard/MessagesPage';
import { SettingsPage } from '@/components/dashboard/SettingsPage';
import { LockedContent } from '@/components/dashboard/LockedContent';
import { useDashboardStore, Course, NavPage } from '@/store/dashboard-store';
import { BookOpen } from 'lucide-react';

// Pages that require authentication
const protectedPages: NavPage[] = ['lessons', 'leaderboard', 'skill-graph', 'certificates', 'messages'];

// Empty state when no courses exist
function EmptyCoursesState() {
  return (
    <div className="flex items-center justify-center h-64 p-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-8 h-8 text-orange-500" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">No Courses Available</h2>
        <p className="text-sm text-muted-foreground">
          The administrator hasn't added any courses yet.
        </p>
      </div>
    </div>
  );
}

// Page content renderer based on active navigation
function PageContent({ 
  activePage, 
  courses, 
  hasLoaded, 
  isAuthenticated, 
  onLoginClick 
}: { 
  activePage: NavPage; 
  courses: Course[]; 
  hasLoaded: boolean;
  isAuthenticated: boolean;
  onLoginClick: () => void;
}) {
  // Check if page is protected and user is not authenticated
  if (protectedPages.includes(activePage) && !isAuthenticated) {
    const pageNames: Record<NavPage, string> = {
      'overview': 'Overview',
      'lessons': 'Lessons',
      'leaderboard': 'Leaderboard',
      'skill-graph': 'Skill Graph',
      'courses': 'Courses',
      'certificates': 'Certificates',
      'messages': 'Messages',
      'settings': 'Settings',
    };
    
    return (
      <LockedContent
        featureName={pageNames[activePage]}
        onLoginClick={onLoginClick}
      />
    );
  }

  switch (activePage) {
    case 'overview':
      return <OverviewPage />;
    case 'lessons':
      return <LessonsPage />;
    case 'leaderboard':
      return <LeaderboardPage />;
    case 'skill-graph':
      return <SkillGraphPage />;
    case 'courses':
      return courses.length > 0 ? <RecommendedCoursesSection onLoginClick={onLoginClick} /> : (hasLoaded ? <EmptyCoursesState /> : null);
    case 'certificates':
      return <CertificatesPage />;
    case 'messages':
      return <MessagesPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <OverviewPage />;
  }
}

export default function DashboardPage() {
  const { activePage, isAuthenticated, currentUserRole, courses, setCourses } = useDashboardStore();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load courses in the background without blocking UI
  useEffect(() => {
    const loadCourses = async () => {
      try {
        const response = await fetch('/api/courses');
        const data = await response.json();

        if (data.courses) {
          // Transform API courses to store format
          const coursesData: Course[] = data.courses.map((c: any) => ({
            id: c.id,
            title: c.title,
            instructor: c.instructor,
            rating: c.rating || 4.5,
            reviews: c.reviews || 0,
            price: c.price || 0,
            originalPrice: c.originalPrice,
            image: c.image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
            isNew: false,
            students: c.students || 0,
            category: c.category || 'Development',
            duration: c.duration || '10h 00m',
            level: c.level || 'Beginner' as const,
            enrolled: false,
            progress: 0,
            modules: c.modules?.map((m: any) => ({
              id: m.id,
              courseId: c.id,
              title: m.title,
              description: m.description || '',
              order: m.order || 0,
              lessons: m.lessons?.map((l: any) => ({
                id: l.id,
                moduleId: m.id,
                courseId: c.id,
                title: l.title,
                description: l.description || '',
                duration: l.duration || '10:00',
                type: l.type || 'video' as const,
                order: l.order || 0,
                completed: false,
              })) || [],
            })) || [],
          }));
          setCourses(coursesData);
        }
      } catch (error) {
        console.error('Failed to load courses:', error);
      } finally {
        setHasLoaded(true);
      }
    };

    loadCourses();
  }, [setCourses, courses.length]);

  // Show appropriate dashboard after login based on role
  if (isAuthenticated) {
    if (currentUserRole === 'admin') {
      return (
        <>
          <NotificationToast />
          <AdminDashboard />
        </>
      );
    }
    return (
      <>
        <NotificationToast />
        <UserDashboard />
      </>
    );
  }

  // Show main courses dashboard when not logged in
  return (
    <div className="min-h-screen bg-background flex">
      <NotificationToast />
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0">
        <TopBar />
        
        <div className="flex-1 flex flex-col xl:flex-row">
          <div className="flex-1 p-4 md:p-6 overflow-y-auto">
            <PageContent 
              activePage={activePage} 
              courses={courses} 
              hasLoaded={hasLoaded} 
              isAuthenticated={isAuthenticated}
              onLoginClick={() => setShowLoginModal(true)}
            />
          </div>

          <div className="hidden xl:block">
            <RightSidebar />
          </div>
        </div>
      </main>
    </div>
  );
}
