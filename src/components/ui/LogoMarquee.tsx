"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export interface LogoMarqueeProps {
  logos: Array<{ name: string }>;
  className?: string;
}

export function LogoMarquee({ logos, className }: LogoMarqueeProps) {
  return (
    <div className={cn('w-full overflow-hidden', className)}>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
        {logos.map((logo, index) => (
          <div
            key={index}
            className="text-xl md:text-2xl font-bold text-dark grayscale opacity-50 hover:opacity-100 transition-opacity duration-300"
          >
            {logo.name}
          </div>
        ))}
      </div>
    </div>
  );
}
