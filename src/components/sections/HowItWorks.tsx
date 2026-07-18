import React from 'react';
import { Stepper } from '@/components/ui/Stepper';
import { cn } from '@/lib/utils';

export interface HowItWorksProps {
  steps: Array<{ number: number; title: string; description: string; icon?: string }>;
  className?: string;
}

export function HowItWorks({ steps, className }: HowItWorksProps) {
  return (
    <section className={cn('py-20 px-4', className)}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted">
            Our simple, secure process ensures both parties are protected every step of the way.
          </p>
        </div>
        
        <Stepper steps={steps} className="max-w-5xl mx-auto" />
      </div>
    </section>
  );
}
