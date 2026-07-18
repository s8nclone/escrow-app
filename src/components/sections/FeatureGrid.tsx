import React from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';

export interface FeatureGridProps {
  features: Array<{ icon: string; title: string; description: string }>;
  columns?: 2 | 3;
  className?: string;
}

export function FeatureGrid({ features, columns = 3, className }: FeatureGridProps) {
  const gridCols = columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';

  return (
    <section className={cn('py-20 px-4', className)}>
      <div className="max-w-7xl mx-auto">
        <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-8', gridCols)}>
          {features.map((feature, index) => {
            // Dynamically grab icon from Lucide
            const Icon = (LucideIcons as any)[feature.icon] || LucideIcons.HelpCircle;

            return (
              <Card key={index} padding="lg" hoverable bordered>
                <div className="w-12 h-12 rounded-lg bg-primary-light text-primary flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-dark mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
