import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { CTASection } from '@/components/sections/CTASection';
import { faqs } from '@/lib/data/faq';

export const metadata: Metadata = {
  title: 'FAQ - SecureEscrow',
  description: 'Frequently asked questions about SecureEscrow services, fees, disputes, and security.',
};

export default function FAQPage() {
  return (
    <main className="bg-light min-h-screen">
      <Hero 
        title="Frequently Asked Questions" 
        subtitle="Find answers to common questions about how SecureEscrow protects your transactions."
      />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <FAQAccordion faqs={faqs} categories={['General', 'Fees', 'Disputes', 'Security']} />
      </div>
      <CTASection 
        title="Still have questions?"
        subtitle="Our support team is here to help you."
        primaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </main>
  );
}
