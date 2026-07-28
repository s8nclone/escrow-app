"use client";

import React from 'react';
import { useUIStore } from '@/store/useUIStore';
import { Tabs } from '@/components/ui/tabs';
import { Accordion } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

export interface FAQAccordionProps {
  faqs: Array<{ id: string; question: string; answer: string; category: string }>;
  categories: string[];
  className?: string;
}

export function FAQAccordion({ faqs, categories, className }: FAQAccordionProps) {
  const { activeFaqCategory, setActiveFaqCategory } = useUIStore();

  const tabs = categories.map((cat) => ({ label: cat, value: cat.toLowerCase() }));
  
  // Set initial category if none selected but we have categories
  React.useEffect(() => {
    const lowerCategories = categories.map(c => c.toLowerCase());
    if (categories.length > 0 && !lowerCategories.includes(activeFaqCategory)) {
      setActiveFaqCategory(categories[0].toLowerCase());
    }
  }, [categories, activeFaqCategory, setActiveFaqCategory]);

  const filteredFaqs = faqs
    .filter((faq) => faq.category.toLowerCase() === activeFaqCategory.toLowerCase())
    .map((faq) => ({ title: faq.question, content: faq.answer }));

  return (
    <section className={cn('py-20 px-4 max-w-4xl mx-auto', className)}>
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-dark mb-4">Frequently Asked Questions</h2>
        <p className="text-muted">Find answers to common questions about our escrow services.</p>
      </div>
      
      <div className="mb-8 flex justify-center">
        <Tabs
          tabs={tabs}
          activeTab={activeFaqCategory}
          onChange={setActiveFaqCategory}
          className="max-w-xl"
        />
      </div>

      <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
        {filteredFaqs.length > 0 ? (
          <Accordion items={filteredFaqs} />
        ) : (
          <p className="text-center text-muted py-8">No FAQs found for this category.</p>
        )}
      </div>
    </section>
  );
}
