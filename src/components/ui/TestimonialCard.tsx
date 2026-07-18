import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from './Card';

export interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  content: string;
  className?: string;
}

export function TestimonialCard({ name, role, company, content, className }: TestimonialCardProps) {
  return (
    <Card className={cn('relative', className)} padding="lg">
      <div className="absolute top-6 left-6 text-6xl font-serif text-primary/10 leading-none">
        &ldquo;
      </div>
      <div className="relative z-10 pt-4">
        <p className="text-muted italic mb-6">"{content}"</p>
        <div>
          <div className="font-medium text-dark">{name}</div>
          <div className="text-sm text-muted">
            {role}, {company}
          </div>
        </div>
      </div>
    </Card>
  );
}
