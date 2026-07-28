import { FAQItem } from '@/types';

export const faqs: FAQItem[] = [
  {
    id: 'g1',
    category: 'general',
    question: 'What happens to my money during an escrow transaction?',
    answer: 'Your funds are held securely in an independent, regulated trust account. They are never commingled with our operating funds, and they remain there until both parties verify that the transaction terms have been met.'
  },
  {
    id: 'g2',
    category: 'general',
    question: 'How long does an escrow transaction typically take?',
    answer: 'The duration depends on the transaction type and the agreed terms. Digital asset transfers might take a few hours, while physical goods or real estate can take days or weeks. The timeline is defined entirely by the buyer and seller.'
  },
  {
    id: 'g3',
    category: 'general',
    question: 'Can I cancel a transaction once it has started?',
    answer: 'Yes, if both parties agree to cancel, the transaction can be voided and the funds will be returned to the buyer minus any processing fees. Unilateral cancellation is only permitted if the other party fails to meet the specified deadlines.'
  },
  {
    id: 'f1',
    category: 'fees',
    question: 'Who pays the escrow fees?',
    answer: 'Fee allocation is decided when creating the transaction. The buyer can pay, the seller can pay, or the fee can be split 50/50 between both parties. This must be agreed upon before funding.'
  },
  {
    id: 'f2',
    category: 'fees',
    question: 'Are there any hidden costs?',
    answer: 'No. SecureEscrow operates with complete transparency. The fee calculated at the start of the transaction is the final fee. Standard banking fees (like wire transfer fees) may be charged by your bank independently.'
  },
  {
    id: 'f3',
    category: 'fees',
    question: 'What payment methods do you accept?',
    answer: 'We accept bank wire transfers, ACH payments, and major credit cards for smaller transactions. We also support selected stablecoins for digital asset transactions.'
  },
  {
    id: 'd1',
    category: 'disputes',
    question: 'What happens if the delivered goods do not match the description?',
    answer: 'The buyer must reject the goods during the inspection period. If the seller agrees, the item is returned and funds are released back to the buyer. If the seller disagrees, the transaction enters our formal dispute resolution process.'
  },
  {
    id: 'd2',
    category: 'disputes',
    question: 'How does dispute resolution work?',
    answer: 'A dedicated arbitration specialist will review evidence submitted by both parties, including correspondence, shipping receipts, and photos. Our specialists make a binding decision based strictly on the original transaction terms.'
  },
  {
    id: 'd3',
    category: 'disputes',
    question: 'Is arbitration binding?',
    answer: 'Yes. By using SecureEscrow, both parties agree to abide by the decision of our independent arbitrators should a dispute arise.'
  },
  {
    id: 's1',
    category: 'security',
    question: 'Are my personal details kept private?',
    answer: 'Absolutely. We use bank-level encryption (AES-256) to secure your data. We do not share your financial details with the other party or any unauthorized third parties.'
  },
  {
    id: 's2',
    category: 'security',
    question: 'How are the trust accounts regulated?',
    answer: 'Our trust accounts are audited regularly by independent third-party accounting firms and comply fully with state and federal financial regulations governing escrow services.'
  },
  {
    id: 's3',
    category: 'security',
    question: 'Do you require identity verification (KYC)?',
    answer: 'Yes, to comply with Anti-Money Laundering (AML) laws, we require government-issued ID verification for all users participating in transactions exceeding $3,000.'
  }
];
