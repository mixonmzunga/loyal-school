'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  CreditCard,
  Settings,
  BarChart3,
  Star,
  Plus,
  Trash2,
  GripVertical,
  Play,
  FileText,
  Video,
  HelpCircle,
  Clock,
  Users,
  Target,
  Award,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Eye,
  Save,
  Upload,
  Image as ImageIcon,
  Link,
  Youtube,
  File,
  AlertCircle,
  Sparkles,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  isExpanded?: boolean;
}

interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'video' | 'article' | 'quiz' | 'project';
  order: number;
  videoUrl?: string;
  isPreview?: boolean;
}

interface Skill {
  id: string;
  name: string;
  category: string;
}

interface CourseData {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  originalPrice: number | null;
  image: string;
  category: string;
  level: string;
  duration: string;
  status: string;
  rating: number;
  reviews: number;
  students: number;
  modules: Module[];
  skills: Skill[];
  requirements: string[];
  objectives: string[];
  targetAudience: string[];
}

interface CourseEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: CourseData | null;
  onSave: (course: CourseData) => void;
}

const categories = [
  'Development',
  'Design',
  'Data Science',
  'Business',
  'Marketing',
  'Photography',
  'Music',
  'Language',
  'Health & Fitness',
  'Other'
];

const levels = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];

const lessonTypes = [
  { value: 'video', label: 'Video', icon: Video },
  { value: 'article', label: 'Article', icon: FileText },
  { value: 'quiz', label: 'Quiz', icon: HelpCircle },
  { value: 'project', label: 'Project', icon: Target },
];

export function CourseEditModal({ isOpen, onClose, course, onSave }: CourseEditModalProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'curriculum' | 'pricing' | 'settings'>('basic');
  const [isSaving, setIsSaving] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseData | null>(null);
  const [newRequirement, setNewRequirement] = useState('');
  const [newObjective, setNewObjective] = useState('');
  const [newAudience, setNewAudience] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('General');
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  // Initialize editing course when modal opens
  useEffect(() => {
    if (course) {
      setEditingCourse({
        ...course,
        modules: course.modules || [],
        skills: course.skills || [],
        requirements: course.requirements || [],
        objectives: course.objectives || [],
        targetAudience: course.targetAudience || [],
      });
      // Expand all modules by default
      setExpandedModules(new Set((course.modules || []).map(m => m.id)));
    }
  }, [course, isOpen]);

  if (!isOpen || !editingCourse) return null;

  const updateCourse = (updates: Partial<CourseData>) => {
    setEditingCourse(prev => prev ? { ...prev, ...updates } : null);
  };

  // Module management
  const addModule = () => {
    const newModule: Module = {
      id: `module-${Date.now()}`,
      title: 'New Module',
      description: '',
      order: (editingCourse.modules?.length || 0) + 1,
      lessons: [],
      isExpanded: true,
    };
    updateCourse({
      modules: [...(editingCourse.modules || []), newModule]
    });
    setExpandedModules(prev => new Set([...prev, newModule.id]));
  };

  const updateModule = (moduleId: string, updates: Partial<Module>) => {
    updateCourse({
      modules: (editingCourse.modules || []).map(m =>
        m.id === moduleId ? { ...m, ...updates } : m
      )
    });
  };

  const deleteModule = (moduleId: string) => {
    updateCourse({
      modules: (editingCourse.modules || []).filter(m => m.id !== moduleId)
    });
  };

  const toggleModuleExpand = (moduleId: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  // Lesson management
  const addLesson = (moduleId: string) => {
    const mod = editingCourse.modules?.find(m => m.id === moduleId);
    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: 'New Lesson',
      description: '',
      duration: '10:00',
      type: 'video',
      order: (mod?.lessons?.length || 0) + 1,
    };
    updateModule(moduleId, {
      lessons: [...(mod?.lessons || []), newLesson]
    });
  };

  const updateLesson = (moduleId: string, lessonId: string, updates: Partial<Lesson>) => {
    const mod = editingCourse.modules?.find(m => m.id === moduleId);
    updateModule(moduleId, {
      lessons: (mod?.lessons || []).map(l =>
        l.id === lessonId ? { ...l, ...updates } : l
      )
    });
  };

  const deleteLesson = (moduleId: string, lessonId: string) => {
    const mod = editingCourse.modules?.find(m => m.id === moduleId);
    updateModule(moduleId, {
      lessons: (mod?.lessons || []).filter(l => l.id !== lessonId)
    });
  };

  // Skills management
  const addSkill = () => {
    if (!newSkill.trim()) return;
    const skill: Skill = {
      id: `skill-${Date.now()}`,
      name: newSkill.trim(),
      category: newSkillCategory,
    };
    updateCourse({
      skills: [...(editingCourse.skills || []), skill]
    });
    setNewSkill('');
  };

  const deleteSkill = (skillId: string) => {
    updateCourse({
      skills: (editingCourse.skills || []).filter(s => s.id !== skillId)
    });
  };

  // Requirements management
  const addRequirement = () => {
    if (!newRequirement.trim()) return;
    updateCourse({
      requirements: [...(editingCourse.requirements || []), newRequirement.trim()]
    });
    setNewRequirement('');
  };

  const deleteRequirement = (index: number) => {
    updateCourse({
      requirements: (editingCourse.requirements || []).filter((_, i) => i !== index)
    });
  };

  // Objectives management
  const addObjective = () => {
    if (!newObjective.trim()) return;
    updateCourse({
      objectives: [...(editingCourse.objectives || []), newObjective.trim()]
    });
    setNewObjective('');
  };

  const deleteObjective = (index: number) => {
    updateCourse({
      objectives: (editingCourse.objectives || []).filter((_, i) => i !== index)
    });
  };

  // Target audience management
  const addAudience = () => {
    if (!newAudience.trim()) return;
    updateCourse({
      targetAudience: [...(editingCourse.targetAudience || []), newAudience.trim()]
    });
    setNewAudience('');
  };

  const deleteAudience = (index: number) => {
    updateCourse({
      targetAudience: (editingCourse.targetAudience || []).filter((_, i) => i !== index)
    });
  };

  // Handle save
  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(editingCourse);
    } finally {
      setIsSaving(false);
    }
  };

  // Calculate total lessons
  const totalLessons = (editingCourse.modules || []).reduce(
    (acc, m) => acc + (m.lessons?.length || 0), 0
  );

  // Calculate total duration
  const calculateTotalDuration = () => {
    let totalMinutes = 0;
    (editingCourse.modules || []).forEach(m => {
      (m.lessons || []).forEach(l => {
        const parts = l.duration?.split(':') || ['0', '0'];
        const mins = parseInt(parts[0]) || 0;
        const secs = parseInt(parts[1]) || 0;
        totalMinutes += mins + secs / 60;
      });
    });
    const hours = Math.floor(totalMinutes / 60);
    const mins = Math.round(totalMinutes % 60);
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white dark:bg-card rounded-2xl shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden z-10 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-card px-6 py-4 border-b border-gray-200 dark:border-border flex items-center justify-between z-20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-foreground">Edit Course</h2>
              <p className="text-sm text-gray-500 dark:text-muted-foreground">
                {editingCourse.title || 'Untitled Course'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="gap-1">
              <Clock className="w-3 h-3" />
              {calculateTotalDuration()}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <BookOpen className="w-3 h-3" />
              {totalLessons} lessons
            </Badge>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-secondary rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 dark:border-border bg-gray-50 dark:bg-secondary/50">
          {[
            { id: 'basic', label: 'Basic Info', icon: BookOpen },
            { id: 'curriculum', label: 'Curriculum', icon: Layers },
            { id: 'pricing', label: 'Pricing', icon: CreditCard },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 font-medium transition-colors",
                activeTab === tab.id
                  ? "text-orange-500 border-b-2 border-orange-500 bg-white dark:bg-card"
                  : "text-gray-500 dark:text-muted-foreground hover:text-gray-700 dark:hover:text-foreground"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Basic Info Tab */}
          {activeTab === 'basic' && (
            <div className="space-y-6">
              {/* Course Title & Image */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                      Course Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editingCourse.title}
                      onChange={(e) => updateCourse({ title: e.target.value })}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                      placeholder="Enter course title"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                      Description
                    </label>
                    <textarea
                      value={editingCourse.description || ''}
                      onChange={(e) => updateCourse({ description: e.target.value })}
                      rows={4}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-gray-900 dark:text-foreground"
                      placeholder="Describe what students will learn..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                        Instructor <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={editingCourse.instructor || ''}
                        onChange={(e) => updateCourse({ instructor: e.target.value })}
                        className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                        placeholder="Instructor name"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                        Category
                      </label>
                      <select
                        value={editingCourse.category}
                        onChange={(e) => updateCourse({ category: e.target.value })}
                        className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Course Image */}
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                    Course Image
                  </label>
                  <div className="mt-1 aspect-video rounded-xl border-2 border-dashed border-gray-200 dark:border-border overflow-hidden relative group">
                    {editingCourse.image ? (
                      <>
                        <img
                          src={editingCourse.image}
                          alt="Course"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-white"
                            onClick={() => updateCourse({ image: '' })}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 dark:text-muted-foreground">
                        <ImageIcon className="w-10 h-10 mb-2" />
                        <span className="text-sm">No image</span>
                      </div>
                    )}
                  </div>
                  <input
                    type="text"
                    value={editingCourse.image || ''}
                    onChange={(e) => updateCourse({ image: e.target.value })}
                    className="mt-2 w-full px-3 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    placeholder="Enter image URL"
                  />
                </div>
              </div>

              {/* Skills/Tags */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  Skills & Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {(editingCourse.skills || []).map((skill) => (
                    <Badge
                      key={skill.id}
                      variant="secondary"
                      className="px-3 py-1.5 gap-2 bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                    >
                      {skill.name}
                      <button
                        onClick={() => deleteSkill(skill.id)}
                        className="hover:bg-orange-200 dark:hover:bg-orange-800/50 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                    className="flex-1 px-4 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    placeholder="Add a skill..."
                  />
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="px-3 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                  >
                    <option value="General">General</option>
                    <option value="Technical">Technical</option>
                    <option value="Soft Skills">Soft Skills</option>
                    <option value="Tools">Tools</option>
                  </select>
                  <Button variant="outline" size="sm" onClick={addSkill}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Learning Objectives */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4 text-orange-500" />
                  Learning Objectives
                </label>
                <div className="space-y-2">
                  {(editingCourse.objectives || []).map((obj, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-secondary rounded-lg group">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="flex-1 text-sm text-gray-700 dark:text-foreground">{obj}</span>
                      <button
                        onClick={() => deleteObjective(index)}
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newObjective}
                    onChange={(e) => setNewObjective(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addObjective()}
                    className="flex-1 px-4 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    placeholder="Students will be able to..."
                  />
                  <Button variant="outline" size="sm" onClick={addObjective}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-500" />
                  Requirements
                </label>
                <div className="space-y-2">
                  {(editingCourse.requirements || []).map((req, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-secondary rounded-lg group">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                      <span className="flex-1 text-sm text-gray-700 dark:text-foreground">{req}</span>
                      <button
                        onClick={() => deleteRequirement(index)}
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addRequirement()}
                    className="flex-1 px-4 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    placeholder="Students need to have..."
                  />
                  <Button variant="outline" size="sm" onClick={addRequirement}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Target Audience */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-900 dark:text-foreground uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-orange-500" />
                  Target Audience
                </label>
                <div className="space-y-2">
                  {(editingCourse.targetAudience || []).map((aud, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-secondary rounded-lg group">
                      <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-500 text-xs font-semibold flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="flex-1 text-sm text-gray-700 dark:text-foreground">{aud}</span>
                      <button
                        onClick={() => deleteAudience(index)}
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newAudience}
                    onChange={(e) => setNewAudience(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addAudience()}
                    className="flex-1 px-4 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    placeholder="This course is for..."
                  />
                  <Button variant="outline" size="sm" onClick={addAudience}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Curriculum Tab */}
          {activeTab === 'curriculum' && (
            <div className="space-y-6">
              {/* Curriculum Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-foreground">Course Curriculum</h3>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground">
                    {editingCourse.modules?.length || 0} modules • {totalLessons} lessons • {calculateTotalDuration()}
                  </p>
                </div>
                <Button
                  onClick={addModule}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Module
                </Button>
              </div>

              {/* Modules List */}
              <div className="space-y-4">
                {(editingCourse.modules || []).map((module, moduleIndex) => (
                  <div
                    key={module.id}
                    className="border border-gray-200 dark:border-border rounded-xl overflow-hidden"
                  >
                    {/* Module Header */}
                    <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-secondary">
                      <GripVertical className="w-5 h-5 text-gray-400 cursor-grab" />
                      <button
                        onClick={() => toggleModuleExpand(module.id)}
                        className="flex items-center gap-2 flex-1 text-left"
                      >
                        {expandedModules.has(module.id) ? (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-500" />
                        )}
                        <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-500 font-semibold text-sm">
                          {moduleIndex + 1}
                        </div>
                        <div className="flex-1">
                          <input
                            type="text"
                            value={module.title}
                            onChange={(e) => updateModule(module.id, { title: e.target.value })}
                            className="font-medium text-gray-900 dark:text-foreground bg-transparent border-0 focus:outline-none focus:ring-0 w-full"
                            placeholder="Module title"
                          />
                          <p className="text-xs text-gray-500 dark:text-muted-foreground">
                            {module.lessons?.length || 0} lessons
                          </p>
                        </div>
                      </button>
                      <button
                        onClick={() => deleteModule(module.id)}
                        className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Module Content (Lessons) */}
                    {expandedModules.has(module.id) && (
                      <div className="p-4 space-y-3 border-t border-gray-200 dark:border-border">
                        {/* Module Description */}
                        <div>
                          <label className="text-xs font-medium text-gray-500 dark:text-muted-foreground mb-1 block">
                            Module Description
                          </label>
                          <input
                            type="text"
                            value={module.description || ''}
                            onChange={(e) => updateModule(module.id, { description: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-border rounded-lg bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                            placeholder="What will students learn in this module?"
                          />
                        </div>

                        {/* Lessons List */}
                        <div className="space-y-2">
                          {(module.lessons || []).map((lesson, lessonIndex) => (
                            <div
                              key={lesson.id}
                              className="flex items-center gap-3 p-3 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-lg group hover:border-orange-300 dark:hover:border-orange-700 transition-colors"
                            >
                              <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                              <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-secondary flex items-center justify-center text-gray-500 text-xs font-semibold">
                                {lessonIndex + 1}
                              </div>
                              <div className="flex-1 grid grid-cols-12 gap-2">
                                <input
                                  type="text"
                                  value={lesson.title}
                                  onChange={(e) => updateLesson(module.id, lesson.id, { title: e.target.value })}
                                  className="col-span-6 px-3 py-1.5 text-sm border-0 bg-transparent focus:outline-none focus:ring-0 text-gray-900 dark:text-foreground"
                                  placeholder="Lesson title"
                                />
                                <select
                                  value={lesson.type}
                                  onChange={(e) => updateLesson(module.id, lesson.id, { type: e.target.value as Lesson['type'] })}
                                  className="col-span-2 px-2 py-1.5 text-xs border border-gray-200 dark:border-border rounded bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-1 focus:ring-orange-500 text-gray-900 dark:text-foreground"
                                >
                                  {lessonTypes.map((type) => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  value={lesson.duration}
                                  onChange={(e) => updateLesson(module.id, lesson.id, { duration: e.target.value })}
                                  className="col-span-2 px-2 py-1.5 text-xs border border-gray-200 dark:border-border rounded bg-gray-50 dark:bg-secondary focus:outline-none focus:ring-1 focus:ring-orange-500 text-gray-900 dark:text-foreground"
                                  placeholder="10:00"
                                />
                                <label className="col-span-2 flex items-center gap-1 text-xs text-gray-500 dark:text-muted-foreground cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={lesson.isPreview}
                                    onChange={(e) => updateLesson(module.id, lesson.id, { isPreview: e.target.checked })}
                                    className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                                  />
                                  Preview
                                </label>
                              </div>
                              <button
                                onClick={() => deleteLesson(module.id, lesson.id)}
                                className="p-1.5 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Lesson Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full border-dashed"
                          onClick={() => addLesson(module.id)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Lesson
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Empty State */}
              {(editingCourse.modules || []).length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-gray-200 dark:border-border rounded-xl">
                  <Layers className="w-12 h-12 mx-auto text-gray-400 dark:text-muted-foreground mb-4" />
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-2">No modules yet</h3>
                  <p className="text-sm text-gray-500 dark:text-muted-foreground mb-4">
                    Start building your course by adding modules and lessons
                  </p>
                  <Button
                    onClick={addModule}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Module
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Pricing Tab */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              {/* Pricing Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6 space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-orange-500" />
                    Course Pricing
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                        Current Price (MWK) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative mt-1">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">MWK</span>
                        <input
                          type="number"
                          value={editingCourse.price}
                          onChange={(e) => updateCourse({ price: parseFloat(e.target.value) || 0 })}
                          className="w-full pl-14 pr-4 py-3 border border-gray-200 dark:border-border rounded-xl bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground text-lg"
                          placeholder="50000"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">
                        Original Price (MWK)
                      </label>
                      <div className="relative mt-1">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">MWK</span>
                        <input
                          type="number"
                          value={editingCourse.originalPrice || ''}
                          onChange={(e) => updateCourse({ originalPrice: parseFloat(e.target.value) || null })}
                          className="w-full pl-14 pr-4 py-3 border border-gray-200 dark:border-border rounded-xl bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground text-lg"
                          placeholder="100000"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Set a higher price to show a discount
                      </p>
                    </div>
                    {editingCourse.originalPrice && editingCourse.originalPrice > editingCourse.price && (
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 text-center">
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Students save <strong>MWK {((editingCourse.originalPrice - editingCourse.price)).toLocaleString()}</strong>
                          {' '}({Math.round((1 - editingCourse.price / editingCourse.originalPrice) * 100)}% off)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6 space-y-4">
                  <h3 className="font-semibold text-gray-900 dark:text-foreground flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-500" />
                    Price Preview
                  </h3>
                  <div className="bg-white dark:bg-card rounded-lg p-4 border border-gray-200 dark:border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-orange-400 to-amber-300 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-white/70" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-foreground line-clamp-1">
                          {editingCourse.title || 'Course Title'}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-muted-foreground">
                          {editingCourse.instructor || 'Instructor'}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {editingCourse.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {editingCourse.level}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-border">
                      <div className="flex items-center justify-between">
                        <div>
                          {editingCourse.originalPrice && editingCourse.originalPrice > editingCourse.price && (
                            <p className="text-sm text-gray-500 line-through">
                              MWK {editingCourse.originalPrice.toLocaleString()}
                            </p>
                          )}
                          <p className="text-2xl font-bold text-orange-500">
                            MWK {editingCourse.price?.toLocaleString() || '0'}
                          </p>
                        </div>
                        <Button className="bg-gradient-to-r from-orange-500 to-amber-500">
                          Enroll Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Stats */}
              <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 dark:text-foreground flex items-center gap-2 mb-4">
                  <BarChart3 className="w-5 h-5 text-orange-500" />
                  Course Statistics
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white dark:bg-card rounded-lg p-4 text-center">
                    <Users className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-2xl font-bold text-gray-900 dark:text-foreground">
                      {editingCourse.students?.toLocaleString() || 0}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-muted-foreground">Students</p>
                  </div>
                  <div className="bg-white dark:bg-card rounded-lg p-4 text-center">
                    <Star className="w-6 h-6 mx-auto text-yellow-500 mb-2" />
                    <p className="text-2xl font-bold text-gray-900 dark:text-foreground">
                      {editingCourse.rating || 0}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-muted-foreground">Rating</p>
                  </div>
                  <div className="bg-white dark:bg-card rounded-lg p-4 text-center">
                    <BookOpen className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-2xl font-bold text-gray-900 dark:text-foreground">
                      {editingCourse.reviews?.toLocaleString() || 0}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-muted-foreground">Reviews</p>
                  </div>
                  <div className="bg-white dark:bg-card rounded-lg p-4 text-center">
                    <Award className="w-6 h-6 mx-auto text-orange-500 mb-2" />
                    <p className="text-2xl font-bold text-gray-900 dark:text-foreground">
                      MWK {((editingCourse.students || 0) * (editingCourse.price || 0)).toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-muted-foreground">Revenue</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              {/* Course Status */}
              <div className="bg-gray-50 dark:bg-secondary rounded-xl p-6 space-y-4">
                <h3 className="font-semibold text-gray-900 dark:text-foreground flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-500" />
                  Course Settings
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Status</label>
                    <select
                      value={editingCourse.status || 'draft'}
                      onChange={(e) => updateCourse({ status: e.target.value })}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Level</label>
                    <select
                      value={editingCourse.level || 'Beginner'}
                      onChange={(e) => updateCourse({ level: e.target.value })}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                    >
                      {levels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-muted-foreground">Duration</label>
                    <input
                      type="text"
                      value={editingCourse.duration || calculateTotalDuration()}
                      onChange={(e) => updateCourse({ duration: e.target.value })}
                      className="mt-1 w-full px-4 py-2.5 border border-gray-200 dark:border-border rounded-xl bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-foreground"
                      placeholder="e.g., 24h 30m"
                    />
                  </div>
                </div>
              </div>

              {/* Status Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={cn(
                  "rounded-xl p-4 border-2 cursor-pointer transition-all",
                  editingCourse.status === 'draft'
                    ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                    : "border-gray-200 dark:border-border hover:border-yellow-300"
                )}
                  onClick={() => updateCourse({ status: 'draft' })}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      editingCourse.status === 'draft'
                        ? "bg-yellow-500 text-white"
                        : "bg-gray-100 dark:bg-secondary text-gray-500"
                    )}>
                      <File className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-foreground">Draft</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">
                        Only visible to admins
                      </p>
                    </div>
                  </div>
                </div>

                <div className={cn(
                  "rounded-xl p-4 border-2 cursor-pointer transition-all",
                  editingCourse.status === 'published'
                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                    : "border-gray-200 dark:border-border hover:border-green-300"
                )}
                  onClick={() => updateCourse({ status: 'published' })}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      editingCourse.status === 'published'
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 dark:bg-secondary text-gray-500"
                    )}>
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-foreground">Published</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">
                        Visible to everyone
                      </p>
                    </div>
                  </div>
                </div>

                <div className={cn(
                  "rounded-xl p-4 border-2 cursor-pointer transition-all",
                  editingCourse.status === 'archived'
                    ? "border-gray-500 bg-gray-100 dark:bg-secondary"
                    : "border-gray-200 dark:border-border hover:border-gray-400"
                )}
                  onClick={() => updateCourse({ status: 'archived' })}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      editingCourse.status === 'archived'
                        ? "bg-gray-500 text-white"
                        : "bg-gray-100 dark:bg-secondary text-gray-500"
                    )}>
                      <Trash2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-foreground">Archived</p>
                      <p className="text-xs text-gray-500 dark:text-muted-foreground">
                        Hidden from listings
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                <h3 className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-2 mb-2">
                  <AlertCircle className="w-5 h-5" />
                  Danger Zone
                </h3>
                <p className="text-sm text-red-600/70 dark:text-red-400/70 mb-4">
                  Deleting this course will permanently remove all associated data including modules, lessons, and student enrollments.
                </p>
                <Button variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Course
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-card px-6 py-4 border-t border-gray-200 dark:border-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-muted-foreground">
            <Clock className="w-4 h-4" />
            Last updated: {new Date().toLocaleDateString()}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!editingCourse.title || !editingCourse.instructor}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
