import React from 'react';
import { cn } from '@/lib/utils';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
}

export function Alert({ variant = 'info', title, children, className, ...props }: AlertProps) {
  const variants = {
    info: 'bg-primary-light border-primary text-primary',
    success: 'bg-accent/10 border-accent text-accent',
    warning: 'bg-amber-50 border-amber-500 text-amber-900',
    error: 'bg-red-50 border-red-500 text-red-900',
  };

  return (
    <div
      className={cn(
        'p-4 rounded-lg border text-sm flex flex-col gap-1',
        variants[variant],
        className
      )}
      role="alert"
      {...props}
    >
      {title && <h5 className="font-semibold text-base leading-tight">{title}</h5>}
      <div className="text-sm">{children}</div>
    </div>
  );
}
