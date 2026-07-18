import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
}

export function Badge({ children, variant = 'default', className, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-dark/5 text-dark',
    primary: 'bg-primary-light text-primary',
    success: 'bg-accent/10 text-accent',
    warning: 'bg-amber-100 text-amber-800',
    error: 'bg-red-100 text-red-800',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-md text-xs font-medium px-2.5 py-1',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
