"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export interface TabsProps {
  tabs: Array<{ label: string; value: string }>;
  activeTab: string;
  onChange: (value: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn('w-full', className)}>
      <div className="flex space-x-2 border-b border-border overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            className={cn(
              'px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap outline-none',
              activeTab === tab.value
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted hover:text-dark border-b-2 border-transparent'
            )}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
