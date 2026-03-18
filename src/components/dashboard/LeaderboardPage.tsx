'use client';

import { useState, useEffect } from 'react';
import { Trophy, Medal, Crown, Flame, Star, TrendingUp, ChevronUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  streak: number;
  level: number;
  badges: string[];
  coursesCompleted: number;
  coursesEnrolled: number;
}

export function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('/api/leaderboard');
        const data = await response.json();
        setLeaderboard(data.leaderboard || []);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border-yellow-500/30';
      case 2:
        return 'bg-gradient-to-r from-gray-500/10 to-slate-500/10 border-gray-500/30';
      case 3:
        return 'bg-gradient-to-r from-amber-600/10 to-orange-500/10 border-amber-600/30';
      default:
        return 'bg-card border-border';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 bg-card rounded-2xl animate-pulse border border-border" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Trophy className="w-7 h-7 text-orange-500" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground mt-1">Top learners ranked by points</p>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 2nd Place */}
          <div className="flex flex-col items-center pt-8">
            <div className="relative">
              <Avatar className="w-16 h-16 ring-4 ring-gray-400">
                <AvatarImage src={leaderboard[1]?.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-gray-400 to-slate-500 text-white text-xl">
                  {leaderboard[1]?.name?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                2
              </div>
            </div>
            <h3 className="font-semibold text-foreground mt-4 text-center truncate w-full">{leaderboard[1]?.name}</h3>
            <p className="text-sm text-muted-foreground">{leaderboard[1]?.points.toLocaleString()} pts</p>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center">
            <Crown className="w-8 h-8 text-yellow-400 mb-2 animate-bounce" />
            <div className="relative">
              <Avatar className="w-20 h-20 ring-4 ring-yellow-400">
                <AvatarImage src={leaderboard[0]?.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-yellow-400 to-amber-500 text-white text-2xl">
                  {leaderboard[0]?.name?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                1
              </div>
            </div>
            <h3 className="font-semibold text-foreground mt-4 text-center truncate w-full">{leaderboard[0]?.name}</h3>
            <p className="text-sm text-muted-foreground">{leaderboard[0]?.points.toLocaleString()} pts</p>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center pt-12">
            <div className="relative">
              <Avatar className="w-14 h-14 ring-4 ring-amber-600">
                <AvatarImage src={leaderboard[2]?.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-amber-600 to-orange-500 text-white text-lg">
                  {leaderboard[2]?.name?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-xs shadow-lg">
                3
              </div>
            </div>
            <h3 className="font-semibold text-foreground mt-4 text-center truncate w-full">{leaderboard[2]?.name}</h3>
            <p className="text-sm text-muted-foreground">{leaderboard[2]?.points.toLocaleString()} pts</p>
          </div>
        </div>
      )}

      {/* Full Leaderboard List */}
      <div className="space-y-3">
        {leaderboard.map((entry, index) => (
          <div
            key={entry.id}
            className={cn(
              'flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 hover:shadow-md',
              getRankStyle(entry.rank)
            )}
          >
            {/* Rank */}
            <div className="w-12 flex justify-center flex-shrink-0">
              {getRankIcon(entry.rank)}
            </div>

            {/* Avatar */}
            <Avatar className="w-12 h-12">
              <AvatarImage src={entry.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                {entry.name?.charAt(0)?.toUpperCase()}
              </AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground truncate">{entry.name}</h3>
                <Badge variant="secondary" className="text-xs">
                  Lv.{entry.level}
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  {entry.streak} day streak
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-500" />
                  {entry.coursesCompleted} completed
                </span>
              </div>
            </div>

            {/* Points */}
            <div className="text-right flex-shrink-0">
              <p className="text-xl font-bold text-foreground">{entry.points.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">points</p>
            </div>
          </div>
        ))}
      </div>

      {leaderboard.length === 0 && (
        <div className="bg-card rounded-2xl p-12 border border-border text-center">
          <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No learners yet</h3>
          <p className="text-muted-foreground">Be the first to enroll in a course and start earning points!</p>
        </div>
      )}
    </div>
  );
}
