"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface StepperProps {
  steps: Array<{ title: string; description: string }>;
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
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
      stiffness: 90,
      damping: 15,
    },
  },
};

export function Stepper({ steps, className }: StepperProps) {
  return (
    <motion.div 
      className={cn('flex flex-col md:flex-row gap-8 md:gap-4', className)}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {steps.map((step, index) => (
        <motion.div 
          key={index} 
          className="flex-1 relative"
          variants={itemVariants}
        >
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 shrink-0 rounded-full bg-primary text-white flex items-center justify-center font-medium z-10 relative">
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-5 left-10 w-full h-[2px] bg-border z-0" />
            )}
          </div>
          <div>
            <h3 className="font-medium text-dark text-lg mb-2">{step.title}</h3>
            <p className="text-sm text-muted">{step.description}</p>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
