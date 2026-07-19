import React from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface TypographicalBannerProps {
  className?: string;
}

export function TypographicalBanner({ className }: TypographicalBannerProps) {
  return (
    <section className={cn('min-h-[90vh] w-full bg-dark text-white border-t border-white/10 flex items-center justify-center py-24 px-6 sm:px-12', className)}>
      <div className="max-w-6xl w-full text-left flex flex-col items-start justify-center">
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.05] font-extrabold tracking-tight max-w-5xl mb-12">
          You focus on closing key deals — we'll handle the{' '}
          <span className="text-[#0052FF] font-black">trust</span>,{' '}
          <span className="text-[#0052FF] font-black">security</span>, and{' '}
          <span className="text-[#00C853] font-black">instant payouts</span> behind{' '}
          <span className="text-[#0052FF] font-black">every transaction.</span>
        </h2>
        <Button 
          href="/contact" 
          className="bg-white text-dark hover:bg-white/90 border-none rounded-lg px-8 py-4 text-base font-semibold shadow-sm transition-all"
        >
          Okay, Let's Go!
        </Button>
      </div>
    </section>
  );
}
