'use client';

import { useState, useEffect } from 'react';
import { Network, Star, TrendingUp, Award, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
}

interface UserSkill extends Skill {
  userId: string;
}

// Sample skills for demo
const sampleSkills: UserSkill[] = [
  { id: '1', name: 'React', level: 4, category: 'Frontend', userId: 'demo' },
  { id: '2', name: 'TypeScript', level: 3, category: 'Frontend', userId: 'demo' },
  { id: '3', name: 'Node.js', level: 3, category: 'Backend', userId: 'demo' },
  { id: '4', name: 'Python', level: 2, category: 'Backend', userId: 'demo' },
  { id: '5', name: 'SQL', level: 3, category: 'Database', userId: 'demo' },
  { id: '6', name: 'UI Design', level: 2, category: 'Design', userId: 'demo' },
  { id: '7', name: 'Git', level: 4, category: 'Tools', userId: 'demo' },
  { id: '8', name: 'Docker', level: 2, category: 'DevOps', userId: 'demo' },
];

export function SkillGraphPage() {
  const [skills] = useState<UserSkill[]>(sampleSkills);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(skills.map(s => s.category))];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(s => s.category === selectedCategory);

  const getSkillColor = (level: number) => {
    if (level >= 4) return 'from-green-500 to-emerald-500';
    if (level >= 3) return 'from-blue-500 to-cyan-500';
    if (level >= 2) return 'from-yellow-500 to-amber-500';
    return 'from-gray-400 to-gray-500';
  };

  const getSkillBgColor = (level: number) => {
    if (level >= 4) return 'bg-green-100 dark:bg-green-900/30';
    if (level >= 3) return 'bg-blue-100 dark:bg-blue-900/30';
    if (level >= 2) return 'bg-yellow-100 dark:bg-yellow-900/30';
    return 'bg-gray-100 dark:bg-gray-900/30';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Network className="w-7 h-7 text-orange-500" />
          Skill Graph
        </h1>
        <p className="text-muted-foreground mt-1">Your skills and proficiency levels</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-orange-500" />
            <span className="text-sm text-muted-foreground">Total Skills</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{skills.length}</p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-muted-foreground">Expert Level</span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {skills.filter(s => s.level >= 4).length}
          </p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-muted-foreground">Avg Level</span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {(skills.reduce((acc, s) => acc + s.level, 0) / skills.length).toFixed(1)}
          </p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-purple-500" />
            <span className="text-sm text-muted-foreground">Categories</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{categories.length - 1}</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all',
              selectedCategory === cat
                ? 'bg-orange-500 text-white'
                : 'bg-card text-muted-foreground hover:bg-secondary border border-border'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className={cn(
              'rounded-2xl p-4 border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
              getSkillBgColor(skill.level)
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold',
                `bg-gradient-to-br ${getSkillColor(skill.level)}`
              )}>
                {skill.level}
              </div>
              <Badge variant="secondary" className="text-xs capitalize">
                {skill.category}
              </Badge>
            </div>

            <h3 className="font-semibold text-foreground mb-2">{skill.name}</h3>
            
            {/* Level Progress */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Level {skill.level}</span>
                <span>{skill.level >= 4 ? 'Expert' : skill.level >= 3 ? 'Intermediate' : 'Beginner'}</span>
              </div>
              <Progress 
                value={(skill.level / 5) * 100} 
                className="h-2"
              />
            </div>

            {/* Skill Points */}
            <div className="mt-3 flex gap-1">
              {[1, 2, 3, 4, 5].map((point) => (
                <div
                  key={point}
                  className={cn(
                    'w-4 h-4 rounded-full',
                    point <= skill.level
                      ? `bg-gradient-to-br ${getSkillColor(skill.level)}`
                      : 'bg-gray-200 dark:bg-gray-700'
                  )}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {filteredSkills.length === 0 && (
        <div className="bg-card rounded-2xl p-12 border border-border text-center">
          <Network className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No skills found</h3>
          <p className="text-muted-foreground">Complete courses to unlock new skills!</p>
        </div>
      )}
    </div>
  );
}
