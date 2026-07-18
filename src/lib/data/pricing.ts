import { PricingTier } from '@/types';

export const pricingTiers: PricingTier[] = [
  {
    id: 'p1',
    name: 'Micro',
    range: '$0 - $5,000',
    percentage: 3.25,
    description: 'Ideal for freelance gigs, small digital goods, and standard retail purchases.',
    features: [
      'Standard email support',
      'Credit card & ACH deposits',
      'Basic dispute resolution',
      '7-day inspection period max'
    ]
  },
  {
    id: 'p2',
    name: 'Standard',
    range: '$5,001 - $25,000',
    percentage: 2.5,
    description: 'Perfect for used vehicles, premium domain names, and larger project milestones.',
    features: [
      'Priority email support',
      'Wire transfer required',
      'Advanced document verification',
      '14-day inspection period max'
    ]
  },
  {
    id: 'p3',
    name: 'Premium',
    range: '$25,001 - $100,000',
    percentage: 1.5,
    description: 'Designed for heavy machinery, luxury goods, and small business acquisitions.',
    features: [
      'Dedicated phone support',
      'Expedited wire processing',
      'Title & lien check included',
      'Custom inspection terms'
    ]
  },
  {
    id: 'p4',
    name: 'Enterprise',
    range: 'Over $100,000',
    percentage: 0.89,
    description: 'Tailored for real estate, international trade, and corporate M&A.',
    features: [
      'Assigned transaction officer',
      'Custom legal addendums',
      'Multi-currency support',
      'On-site arbitration if needed'
    ]
  }
];
