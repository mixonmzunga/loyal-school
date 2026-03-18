'use client';

import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info, Trophy } from 'lucide-react';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDashboardStore } from '@/store/dashboard-store';

const iconMap = {
  success: CheckCircle,
  warning: AlertCircle,
  info: Info,
  achievement: Trophy,
};

const colorMap = {
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  info: 'bg-blue-500',
  achievement: 'bg-orange-500',
};

interface ToastProps {
  id: string;
  type: 'success' | 'warning' | 'info' | 'achievement';
  title: string;
  message: string;
  onDismiss: () => void;
}

function Toast({ type, title, message, onDismiss }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const Icon = iconMap[type];

  const handleDismiss = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      onDismiss();
    }, 300);
  }, [onDismiss]);

  useEffect(() => {
    // Trigger enter animation
    requestAnimationFrame(() => {
      setIsVisible(true);
    });

    // Auto dismiss after 5 seconds
    const timeout = setTimeout(handleDismiss, 5000);

    return () => clearTimeout(timeout);
  }, [handleDismiss]);

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 bg-card rounded-xl shadow-lg border border-border mb-3 transition-all duration-300 transform',
        isVisible && !isExiting
          ? 'translate-x-0 opacity-100'
          : 'translate-x-full opacity-0'
      )}
    >
      <div className={cn('p-2 rounded-lg', colorMap[type])}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground text-sm">{title}</h4>
        <p className="text-xs text-muted-foreground mt-0.5">{message}</p>
      </div>
      <button
        onClick={handleDismiss}
        className="p-1 hover:bg-secondary rounded-lg transition-colors"
      >
        <X className="w-4 h-4 text-muted-foreground" />
      </button>
    </div>
  );
}

export function NotificationToast() {
  const { notifications, markNotificationRead } = useDashboardStore();
  
  const toasts = useMemo(() => {
    return notifications.filter((n) => !n.read).slice(0, 3);
  }, [notifications]);

  const handleDismiss = useCallback((id: string) => {
    markNotificationRead(id);
  }, [markNotificationRead]);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onDismiss={() => handleDismiss(toast.id)}
        />
      ))}
    </div>
  );
}
