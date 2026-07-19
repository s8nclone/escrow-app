import React from 'react';
import { cn } from '@/lib/utils';

export interface DisclaimersProps {
  className?: string;
}

const DISCLAIMER_ITEMS = [
  {
    num: 1,
    title: '#1 AI-powered escrow platform',
    text: 'Based on June 2025 publicly available data comparing the feature sets and user bases of platforms offering AI-driven escrow and milestone payment automation.'
  },
  {
    num: 2,
    title: 'Multi-party support',
    text: 'Available on Business and Enterprise plans. Parties must verify their identity and agree to escrow terms before being added to a transaction.'
  },
  {
    num: 3,
    title: 'Wallets & payouts',
    text: 'Wallet functionality is subject to regional availability and compliance. Automated payouts require account verification and may be delayed due to fraud prevention checks.'
  },
  {
    num: 4,
    title: 'AI dispute resolution',
    text: 'AI-powered resolution is available for eligible transactions. Final decisions may still require human arbitration for complex disputes.'
  },
  {
    num: 5,
    title: 'Payment gateway access',
    text: 'SecureEscrow supports over 30 integrated payment providers. Availability depends on your business region and the payment provider\'s terms.'
  },
  {
    num: 6,
    title: 'Currency conversion',
    text: 'Real-time currency conversion is powered by third-party services. Conversion rates are subject to change and may include a spread.'
  },
  {
    num: 7,
    title: 'In-app messaging',
    text: 'Available on all plans but encrypted messaging is limited to Standard and above. Messaging must comply with SecureEscrow\'s communication policies.'
  },
  {
    num: 8,
    title: 'Personalized onboarding',
    text: 'Available to new or upgrading users on Standard or Business plans for the first 60 days. Services currently offered in English only.'
  },
  {
    num: 9,
    title: '30+ integrations',
    text: 'Compatibility may vary based on your region and third-party provider support.'
  },
  {
    num: 10,
    title: 'Uptime guarantee',
    text: 'SecureEscrow maintains 99.9% uptime on core transaction services. Uptime may vary during scheduled maintenance or force majeure.'
  },
  {
    num: 11,
    title: 'Feature availability',
    text: 'Features vary by plan and region. For details, please view plans and pricing.'
  }
];

export function Disclaimers({ className }: DisclaimersProps) {
  return (
    <section className={cn('py-16 px-4 bg-white border-t border-[#E5E5E5]', className)}>
      <div className="max-w-6xl mx-auto">
        {/* Disclaimers Tag */}
        <div className="mb-8 flex items-start">
          <div className="inline-block bg-[#0052FF] text-white font-semibold text-xs tracking-wider uppercase px-4 py-1.5 rounded-md transform -rotate-3 origin-left shadow-sm">
            Disclaimers
          </div>
        </div>

        {/* Disclaimer List */}
        <ol className="space-y-3.5 text-xs text-[#6B7280] leading-relaxed max-w-5xl">
          {DISCLAIMER_ITEMS.map((item) => (
            <li key={item.num} className="pl-1">
              <span className="font-bold text-[#4B5563]">{item.num}. {item.title}:</span>{' '}
              <span className="text-[#6B7280]">{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
