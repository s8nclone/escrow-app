import React from 'react';
import { cn } from '@/lib/utils';
import { StatCard } from '@/components/ui/StatCard';

export interface StatsStripProps {
  stats: Array<{ value: string; label: string }>;
  className?: string;
}

export function StatsStrip({ stats, className }: StatsStripProps) {
  return (
    <section className={cn('bg-dark text-white py-16 px-4', className)}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
