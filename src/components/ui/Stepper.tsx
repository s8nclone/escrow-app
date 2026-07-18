import React from 'react';
import { cn } from '@/lib/utils';

export interface StepperProps {
  steps: Array<{ number: number; title: string; description: string }>;
  className?: string;
}

export function Stepper({ steps, className }: StepperProps) {
  return (
    <div className={cn('flex flex-col md:flex-row gap-8 md:gap-4', className)}>
      {steps.map((step, index) => (
        <div key={step.number} className="flex-1 relative">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-medium z-10 relative">
              {step.number}
            </div>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-5 left-10 w-full h-[2px] bg-border z-0" />
            )}
          </div>
          <div>
            <h3 className="font-medium text-dark text-lg mb-2">{step.title}</h3>
            <p className="text-sm text-muted">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
