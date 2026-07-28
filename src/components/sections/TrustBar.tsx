import React from 'react';
import { LogoMarquee } from '@/components/ui/logo-marquee';
import { cn } from '@/lib/utils';

export interface TrustBarProps {
  className?: string;
}

const LOGOS = [
  { name: 'TechCrunch' },
  { name: 'Forbes' },
  { name: 'Bloomberg' },
  { name: 'CBN' },
  { name: 'SEC' },
];

export function TrustBar({ className }: TrustBarProps) {
  return (
    <section className={cn('py-12 border-y border-border bg-light', className)}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-sm text-muted uppercase tracking-wider font-semibold mb-8">
          Trusted by
        </h2>
        <LogoMarquee logos={LOGOS} />
      </div>
    </section>
  );
}
