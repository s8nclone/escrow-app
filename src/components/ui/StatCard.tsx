import React from 'react';
import { cn } from '@/lib/utils';

export interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div className={cn('text-center', className)}>
      <div className="text-4xl font-bold text-dark">{value}</div>
      <div className="text-sm text-muted mt-1">{label}</div>
    </div>
  );
}
