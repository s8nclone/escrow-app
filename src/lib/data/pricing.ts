import { PricingTier } from '@/types';

export const pricingTiers: PricingTier[] = [
  {
    id: 'p1',
    name: 'Standard',
    range: '₦0 - ₦1,000,000',
    percentage: 1.5,
    description: 'Perfect for general merchandise, freelance milestones, and standard digital goods.',
    features: [
      'Standard support response',
      'Bank Transfer & Card deposits',
      'Standard dispute resolution',
      'Flexible inspection periods'
    ]
  },
  {
    id: 'p2',
    name: 'Premium',
    range: 'Over ₦1,000,000',
    percentage: 1.0,
    description: 'Designed for high-value classic cars, machinery, and larger commercial contracts.',
    features: [
      'Priority email & chat support',
      'Fast wire processing',
      'Advanced compliance checks',
      'Assigned transaction coordinator'
    ]
  },
  {
    id: 'p3',
    name: 'Enterprise',
    range: 'Bespoke volume tiers',
    percentage: 0,
    description: 'Tailored for real estate deals, corporate M&A, and high-frequency platforms.',
    features: [
      'Dedicated operations lead',
      'Custom legal escrow addendums',
      'Volume fee discounts',
      'Bespoke settlement API access'
    ]
  }
];
