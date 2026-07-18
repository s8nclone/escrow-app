"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionProps {
  items: Array<{ title: string; content: string }>;
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className={cn('w-full', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-border">
            <button
              type="button"
              className="flex w-full justify-between items-center py-4 text-left font-medium text-dark focus:outline-none"
              onClick={() => toggle(index)}
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn('w-5 h-5 text-muted transition-transform duration-200', isOpen && 'rotate-180')}
              />
            </button>
            <div
              className={cn(
                'overflow-hidden transition-all duration-300 ease-in-out',
                isOpen ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
              )}
            >
              <p className="text-muted">{item.content}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
