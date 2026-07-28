import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 - 100
  color?: 'primary' | 'accent' | 'warning' | 'error';
}

export function Progress({ value, color = 'primary', className, ...props }: ProgressProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  const colors = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    warning: 'bg-amber-500',
    error: 'bg-red-500',
  };

  return (
    <div
      className={cn('w-full h-2 bg-dark/10 rounded-full overflow-hidden', className)}
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      {...props}
    >
      <div
        className={cn('h-full transition-all duration-300 rounded-full', colors[color])}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}
