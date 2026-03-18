import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Course Types
export interface Course {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  image: string;
  isNew?: boolean;
  students?: number;
  category: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolled?: boolean;
  progress?: number;
  modules?: Module[];
}

// Lesson Types
export interface Lesson {
  id: string;
  moduleId: string;
  courseId: string;
  title: string;
  description: string;
  duration: string;
  videoUrl?: string;
  type: 'video' | 'article' | 'quiz' | 'project';
  order: number;
  completed: boolean;
  resources?: { name: string; url: string; type: string }[];
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

// Navigation Types
export type NavPage =
  | 'overview'
  | 'lessons'
  | 'leaderboard'
  | 'skill-graph'
  | 'courses'
  | 'certificates'
  | 'messages'
  | 'settings';

// User Types
export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  userRole: UserRole;
  avatar: string;
  points: number;
  streak: number;
  level: number;
  badges: string[];
  courses?: number;
}

// Notification Types
export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'info' | 'achievement';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// Dashboard Store
interface DashboardState {
  // Authentication
  isAuthenticated: boolean;
  currentUserRole: UserRole;
  login: (username: string, password: string, role: UserRole) => boolean;
  loginWithAPI: (userData: User, role: UserRole) => void;
  logout: () => void;

  // Navigation
  activePage: NavPage;
  setActivePage: (page: NavPage) => void;

  // User
  user: User;
  admin: User;
  updateUser: (updates: Partial<User>) => void;
  addPoints: (points: number) => void;

  // Courses
  courses: Course[];
  enrolledCourses: Course[];
  setCourses: (courses: Course[]) => void;
  enrollCourse: (courseId: string) => void;
  updateProgress: (courseId: string, progress: number) => void;

  // Lessons
  modules: Module[];
  selectedCourseId: string | null;
  setSelectedCourseId: (courseId: string | null) => void;
  selectedLessonId: string | null;
  setSelectedLessonId: (lessonId: string | null) => void;
  completeLesson: (lessonId: string) => void;
  getCourseModules: (courseId: string) => Module[];
  getLessonProgress: (courseId: string) => number;

  // Search & Filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  filteredCourses: () => Course[];

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  unreadCount: () => number;

  // UI State
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

// Default User (empty - will be set from database)
const defaultUser: User = {
  id: '',
  name: 'Student',
  email: '',
  role: 'Student',
  userRole: 'user',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Student',
  points: 0,
  streak: 0,
  level: 1,
  badges: [],
};

// Default Admin User
const defaultAdmin: User = {
  id: 'admin-1',
  name: 'Super Admin',
  email: 'admin@loyalschool.com',
  role: 'Platform Administrator',
  userRole: 'admin',
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Admin',
  points: 0,
  streak: 0,
  level: 1,
  badges: ['Administrator'],
};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // Authentication
      isAuthenticated: false,
      currentUserRole: 'user' as UserRole,
      login: (username, password, role) => {
        // Fallback for offline mode - admin credentials
        if (role === 'admin' && password === '123456') {
          set({ isAuthenticated: true, currentUserRole: 'admin' });
          return true;
        }
        return false;
      },
      loginWithAPI: (userData, role) => {
        set({
          isAuthenticated: true,
          currentUserRole: role,
          user: role === 'user' ? userData : get().user,
          admin: role === 'admin' ? userData : get().admin,
        });
      },
      logout: () => set({ isAuthenticated: false, currentUserRole: 'user', user: defaultUser }),

      // Navigation
      activePage: 'overview',
      setActivePage: (page) => set({ activePage: page }),

      // User
      user: defaultUser,
      admin: defaultAdmin,
      updateUser: (updates) =>
        set((state) => {
          if (state.currentUserRole === 'admin') {
            return { admin: { ...state.admin, ...updates } };
          }
          return { user: { ...state.user, ...updates } };
        }),
      addPoints: (points) =>
        set((state) => {
          if (state.currentUserRole === 'admin') {
            return { admin: { ...state.admin, points: state.admin.points + points } };
          }
          return { user: { ...state.user, points: state.user.points + points } };
        }),

      // Courses - Start empty, loaded from API
      courses: [],
      enrolledCourses: [],
      setCourses: (courses) => set({ courses }),
      enrollCourse: (courseId) =>
        set((state) => {
          const course = state.courses.find((c) => c.id === courseId);
          if (course && !course.enrolled) {
            const updatedCourse = { ...course, enrolled: true, progress: 0 };
            return {
              courses: state.courses.map((c) =>
                c.id === courseId ? updatedCourse : c
              ),
              enrolledCourses: [...state.enrolledCourses, updatedCourse],
              user: {
                ...state.user,
                points: state.user.points + 50,
              },
            };
          }
          return state;
        }),
      updateProgress: (courseId, progress) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, progress } : c
          ),
          enrolledCourses: state.enrolledCourses.map((c) =>
            c.id === courseId ? { ...c, progress } : c
          ),
        })),

      // Lessons - Start empty
      modules: [],
      selectedCourseId: null,
      setSelectedCourseId: (courseId) => set({ selectedCourseId: courseId, selectedLessonId: null }),
      selectedLessonId: null,
      setSelectedLessonId: (lessonId) => set({ selectedLessonId: lessonId }),
      completeLesson: (lessonId) =>
        set((state) => {
          const updatedModules = state.modules.map((module) => ({
            ...module,
            lessons: module.lessons.map((lesson) =>
              lesson.id === lessonId ? { ...lesson, completed: true } : lesson
            ),
          }));

          const lesson = state.modules
            .flatMap((m) => m.lessons)
            .find((l) => l.id === lessonId);

          if (lesson) {
            const courseModules = updatedModules.filter((m) => m.courseId === lesson.courseId);
            const totalLessons = courseModules.reduce((acc, m) => acc + m.lessons.length, 0);
            const completedLessons = courseModules.reduce(
              (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
              0
            );
            const progress = Math.round((completedLessons / totalLessons) * 100);

            return {
              modules: updatedModules,
              courses: state.courses.map((c) =>
                c.id === lesson.courseId ? { ...c, progress } : c
              ),
              enrolledCourses: state.enrolledCourses.map((c) =>
                c.id === lesson.courseId ? { ...c, progress } : c
              ),
              user: {
                ...state.user,
                points: state.user.points + 10,
              },
            };
          }

          return { modules: updatedModules };
        }),
      getCourseModules: (courseId) => {
        const state = get();
        return state.modules.filter((m) => m.courseId === courseId).sort((a, b) => a.order - b.order);
      },
      getLessonProgress: (courseId) => {
        const state = get();
        const courseModules = state.modules.filter((m) => m.courseId === courseId);
        const totalLessons = courseModules.reduce((acc, m) => acc + m.lessons.length, 0);
        if (totalLessons === 0) return 0;
        const completedLessons = courseModules.reduce(
          (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
          0
        );
        return Math.round((completedLessons / totalLessons) * 100);
      },

      // Search & Filter
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      selectedCategory: 'All',
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      filteredCourses: () => {
        const state = get();
        let filtered = state.courses.filter((c) => !c.enrolled);

        if (state.searchQuery) {
          const query = state.searchQuery.toLowerCase();
          filtered = filtered.filter(
            (c) =>
              c.title.toLowerCase().includes(query) ||
              c.instructor.toLowerCase().includes(query) ||
              c.category.toLowerCase().includes(query)
          );
        }

        if (state.selectedCategory !== 'All') {
          filtered = filtered.filter(
            (c) => c.category === state.selectedCategory
          );
        }

        return filtered;
      },

      // Notifications - Start empty
      notifications: [],
      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              ...notification,
              id: Date.now().toString(),
              timestamp: new Date(),
              read: false,
            },
            ...state.notifications,
          ],
        })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      unreadCount: () => {
        const state = get();
        return state.notifications.filter((n) => !n.read).length;
      },

      // UI State
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      theme: 'light',
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
      isLoading: false,
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'loyal-school-storage-v2', // Changed key to clear old cached data
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        currentUserRole: state.currentUserRole,
        user: state.user,
        admin: state.admin,
        courses: state.courses,
        enrolledCourses: state.enrolledCourses,
        theme: state.theme,
      }),
    }
  )
);
