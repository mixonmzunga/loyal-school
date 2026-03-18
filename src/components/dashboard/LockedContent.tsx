'use client';

import { Lock, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LockedContentProps {
  featureName: string;
  onLoginClick: () => void;
}

export function LockedContent({ featureName, onLoginClick }: LockedContentProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="w-20 h-20 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-6">
        <Lock className="w-10 h-10 text-orange-500" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">
        {featureName} is Locked
      </h2>
      <p className="text-muted-foreground text-center max-w-md mb-6">
        Please login to access {featureName.toLowerCase()} and other exclusive features. 
        Join our learning community today!
      </p>
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="rounded-xl"
          onClick={() => window.location.reload()}
        >
          Go Back
        </Button>
        <Button
          onClick={onLoginClick}
          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:from-orange-600 hover:to-amber-600"
        >
          <LogIn className="w-4 h-4 mr-2" />
          Login Now
        </Button>
      </div>
    </div>
  );
}
