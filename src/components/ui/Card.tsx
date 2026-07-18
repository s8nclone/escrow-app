import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
  bordered?: boolean;
  hoverable?: boolean;
}

export function Card({ children, className, padding = 'md', bordered = true, hoverable = false, ...props }: CardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-white rounded-xl',
        bordered && 'border border-border',
        hoverable && 'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
