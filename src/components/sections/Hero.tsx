import React from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  className?: string;
}

export function Hero({ title, subtitle, primaryCTA, secondaryCTA, className }: HeroProps) {
  return (
    <section className={cn('py-24 md:py-32 px-4', className)}>
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-dark leading-tight tracking-tight">
          {title}
        </h1>
        <p className="text-xl text-muted mt-6 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Button href={primaryCTA.href} variant="primary" size="lg">
            {primaryCTA.text}
          </Button>
          {secondaryCTA && (
            <Button href={secondaryCTA.href} variant="outline" size="lg">
              {secondaryCTA.text}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
