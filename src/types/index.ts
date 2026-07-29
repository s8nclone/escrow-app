export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  range: string;
  percentage: number;
  description: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  icon: string;
  features: string[];
  whoItsFor: string[];
  feeStructure: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  coverImage?: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type KYCStatus = 'unverified' | 'pending' | 'verified' | 'rejected';
export type UserRoleChoice = 'buying' | 'selling' | 'broker';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  emailVerified: boolean;
  kycStatus: KYCStatus;
  userRole?: UserRoleChoice;
  createdAt: string;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface KYCDocument {
  id: string;
  documentType: 'passport' | 'national_id' | 'driver_license' | 'bvn_nin' | 'utility_bill';
  documentNumber?: string;
  fileUrl: string;
  fileName: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: string;
}

export type TransactionStatus = 'pending' | 'funded' | 'in_progress' | 'disputed' | 'released' | 'cancelled';
export type FeeArrangement = 'buyer_pays' | 'seller_pays' | 'shared' | 'custom';

export interface FeeSplit {
  buyerPercent: number;
  sellerPercent: number;
}

export interface Transaction {
  id: string;
  title: string;
  description: string;
  category: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  feeArrangement: FeeArrangement;
  feeSplit: FeeSplit;
  totalFee: number;
  buyerFee: number;
  sellerFee: number;
  buyerTotal: number;
  sellerReceives: number;
  
  initiatorId: string;
  initiatorRole: 'buyer' | 'seller' | 'agent';
  initiatorName: string;
  initiatorEmail: string;
  initiatorVerified: boolean;
  
  counterpartyEmail: string;
  counterpartyName?: string;
  counterpartyId?: string;
  counterpartyVerified?: boolean;

  payerEmail: string;
  payerName: string;
  payerVerified: boolean;
  
  payeeEmail: string;
  payeeName: string;
  payeeVerified: boolean;

  inviteToken: string;
  acceptedAt?: string;
  fundedAt?: string;
  releasedAt?: string;
  createdAt: string;
  updatedAt: string;
  
  timeline: {
    status: TransactionStatus;
    label: string;
    timestamp: string;
    completed: boolean;
  }[];

  documents?: { id: string; name: string; url: string; uploadedAt: string }[];
  messages?: { id: string; sender: string; text: string; timestamp: string }[];
}

// export type NewTransactionFormDataInput = 
//   Pick<Transaction, 
//     "title" | 
//     "description" | 
//     "category" | 
//     "initiatorRole" | 
//     "counterpartyEmail" | 
//     "amount" | 
//     "feeArrangement" | 
//     "counterpartyName"
//   > & {
//     customBuyerPercent?: number;
//     customSellerPercent?: number;
//   }

export interface NewTransactionFormDataInput {
  title: string;
  description: string;
  category: string;
  initiatorRole: 'buyer' | 'seller';
  counterpartyEmail: string;
  amount: number;
  feeArrangement: 'buyer_pays' | 'seller_pays' | 'shared' | 'custom';
  counterpartyName?: string;
  customBuyerPercent?: number;
  customSellerPercent?: number;
}

export interface BankAccount {
  id: string;
  bankName: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  isDefault: boolean;
}

export interface WalletBalances {
  available: number;
  inEscrow: number;
  pendingRelease: number;
  currency: string;
}

export interface Dispute {
  id: string;
  transactionId: string;
  transactionTitle: string;
  amount: number;
  raisedBy: string;
  raisedByName: string;
  reason: string;
  description: string;
  status: 'open' | 'under_review' | 'resolved' | 'escalated';
  evidenceFiles: { id: string; name: string; url: string }[];
  timeline: { title: string; text: string; timestamp: string }[];
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'transaction' | 'security' | 'verification' | 'system';
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface CalculateFeeResult {
  amount: number;
  rate: number;
  tier: 'standard' | 'premium' | 'enterprise';
  totalFee: number;
  buyerFee: number;
  sellerFee: number;
  buyerTotal: number;
  sellerReceives: number;
  isEnterprise: boolean;
}

export type { ContactFormData } from '@/lib/validators/contact';
