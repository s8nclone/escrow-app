import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 's1',
    title: 'Freelance & Digital Goods Escrow',
    slug: 'freelance-digital',
    description: 'Ensure you get paid for your digital work and deliverables. Buyers fund the project upfront, and funds are held securely until the milestones are met and approved. Perfect for software development, design assets, and marketing deliverables.',
    shortDescription: 'Secure milestone payments for freelancers and digital creators.',
    icon: 'Laptop',
    features: [
      'Customizable milestone payments',
      'Integrated dispute resolution',
      'Support for multiple currencies',
      'Automated release upon approval'
    ],
    whoItsFor: ['Freelancers', 'Agencies', 'Digital Content Creators'],
    feeStructure: 'Typically 1.5% - 3% based on transaction volume'
  },
  {
    id: 's2',
    title: 'Real Estate Escrow',
    slug: 'real-estate',
    description: 'A neutral third party to hold earnest money and closing funds. We manage the secure transfer of property titles and large capital sums, ensuring all contractual obligations are met before the final transfer of ownership.',
    shortDescription: 'Regulated holding of earnest money and closing funds.',
    icon: 'Building',
    features: [
      'Compliant with state real estate regulations',
      'Secure wire transfer routing',
      'Document and title verification',
      'Dedicated transaction officers'
    ],
    whoItsFor: ['Home Buyers/Sellers', 'Real Estate Brokers', 'Title Companies'],
    feeStructure: 'Flat fee based on property value tiers'
  },
  {
    id: 's3',
    title: 'Vehicle Sales Escrow',
    slug: 'vehicle-sales',
    description: 'Buy or sell classic cars, boats, or heavy machinery with confidence. We verify the existence of the title, hold the funds during the inspection period, and handle the secure release of payment once the vehicle is accepted.',
    shortDescription: 'Safe transactions for high-value vehicles and machinery.',
    icon: 'Car',
    features: [
      'Title and lien verification',
      'Customizable inspection periods',
      'Transportation tracking integration',
      'Protection against title fraud'
    ],
    whoItsFor: ['Classic Car Collectors', 'Dealerships', 'Private Sellers'],
    feeStructure: 'Standard tiered percentage based on vehicle price'
  },
  {
    id: 's4',
    title: 'Domain & Digital Asset Escrow',
    slug: 'domain-digital-assets',
    description: 'Securely buy or sell premium domain names, social media handles, or established websites. We act as the technical intermediary, ensuring the digital asset is transferred to the buyer before releasing the funds to the seller.',
    shortDescription: 'Risk-free transfer of premium domains and digital properties.',
    icon: 'Globe',
    features: [
      'Registry integration',
      'WHOIS verification',
      'Support for IP/Trademark transfers',
      'Rapid turnaround times'
    ],
    whoItsFor: ['Domain Brokers', 'Startup Founders', 'Digital Investors'],
    feeStructure: '2% for transactions under $50k, reduced for higher values'
  },
  {
    id: 's5',
    title: 'Import/Export Trade Escrow',
    slug: 'import-export-trade',
    description: 'Mitigate the risks of international trade. Funds are held safely while goods are manufactured and shipped. Payment is only released upon presentation of agreed shipping documents (like a Bill of Lading) and successful customs clearance.',
    shortDescription: 'Global trade protection for importers and exporters.',
    icon: 'Ship',
    features: [
      'Bill of Lading verification',
      'Multi-currency holding accounts',
      'Customs clearance contingencies',
      'International regulatory compliance'
    ],
    whoItsFor: ['Importers', 'Manufacturers', 'Wholesale Distributors'],
    feeStructure: 'Custom pricing based on jurisdiction and volume'
  }
];
