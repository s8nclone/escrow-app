"use client";

import React from 'react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';

export interface FeatureGridProps {
  features: Array<{ icon: string; title: string; description: string }>;
  columns?: 2 | 3;
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 15,
    },
  },
};

export function FeatureGrid({ features, columns = 3, className }: FeatureGridProps) {
  const gridCols = columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';

  return (
    <section className={cn('py-20 px-4 overflow-hidden', className)}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className={cn('grid grid-cols-1 md:grid-cols-2 gap-8', gridCols)}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feature, index) => {
            const Icon = (LucideIcons as any)[feature.icon] || LucideIcons.HelpCircle;

            return (
              <motion.div key={index} variants={itemVariants}>
                <Card padding="lg" hoverable bordered className="h-full">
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
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
