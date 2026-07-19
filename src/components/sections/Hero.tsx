"use client";

import React from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA?: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  variant?: 'light' | 'dark';
  className?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 16,
    },
  },
};

export function Hero({ title, subtitle, primaryCTA, secondaryCTA, variant = 'light', className }: HeroProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className={cn(
        'py-24 md:py-32 px-4 overflow-hidden',
        isDark ? 'bg-dark' : '',
        className
      )}
    >
      <motion.div 
        className="max-w-3xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className={cn(
            'text-5xl md:text-6xl font-bold leading-tight tracking-tight',
            isDark ? 'text-white' : 'text-dark'
          )}
          variants={itemVariants}
        >
          {title}
        </motion.h1>
        <motion.p 
          className={cn(
            'text-xl mt-6 max-w-2xl mx-auto leading-relaxed',
            isDark ? 'text-gray-400' : 'text-muted'
          )}
          variants={itemVariants}
        >
          {subtitle}
        </motion.p>
        {(primaryCTA || secondaryCTA) && (
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
            variants={itemVariants}
          >
            {primaryCTA && (
              <Button
                href={primaryCTA.href}
                variant="primary"
                size="lg"
                className={isDark ? 'bg-white text-dark hover:bg-white/90' : ''}
              >
                {primaryCTA.text}
              </Button>
            )}
            {secondaryCTA && (
              <Button
                href={secondaryCTA.href}
                variant="outline"
                size="lg"
                className={isDark ? 'border-white/30 text-white hover:bg-white/10' : ''}
              >
                {secondaryCTA.text}
              </Button>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
