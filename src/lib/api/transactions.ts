import { Transaction, TransactionStatus } from '@/types';
import { NewTransactionFormData } from '@/lib/validators/transaction';
import { calculateEscrowFee } from '@/utils/feeCalculator';
import { initialMockTransactions } from './mockData';
import { getStoredUser } from './auth';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const TX_STORAGE_KEY = 'secure_escrow_mock_transactions';

export function getStoredTransactions(): Transaction[] {
  if (typeof window === 'undefined') return initialMockTransactions;
  const stored = localStorage.getItem(TX_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Fallback
    }
  }
  localStorage.setItem(TX_STORAGE_KEY, JSON.stringify(initialMockTransactions));
  return initialMockTransactions;
}

export function saveStoredTransactions(txs: Transaction[]): Transaction[] {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TX_STORAGE_KEY, JSON.stringify(txs));
  }
  return txs;
}

export const transactionsApi = {
  async getTransactions(filters?: {
    status?: string;
    role?: string;
    search?: string;
  }): Promise<Transaction[]> {
    await delay(200);
    let list = getStoredTransactions();

    if (filters?.status && filters.status !== 'all') {
      list = list.filter((tx) => tx.status === filters.status);
    }

    if (filters?.role && filters.role !== 'all') {
      if (filters.role === 'payer') {
        list = list.filter((tx) => tx.payerEmail.toLowerCase() === getStoredUser().email.toLowerCase());
      } else if (filters.role === 'payee') {
        list = list.filter((tx) => tx.payeeEmail.toLowerCase() === getStoredUser().email.toLowerCase());
      }
    }

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (tx) =>
          tx.title.toLowerCase().includes(q) ||
          tx.id.toLowerCase().includes(q) ||
          tx.counterpartyEmail.toLowerCase().includes(q)
      );
    }

    return list;
  },

  async getTransactionById(id: string): Promise<Transaction | null> {
    await delay(150);
    const list = getStoredTransactions();
    return list.find((tx) => tx.id === id) || null;
  },

  async createTransaction(data: NewTransactionFormData): Promise<Transaction> {
    await delay(350);
    const user = getStoredUser();

    // Verification check: initiator MUST be verified to generate a link!
    if (user.kycStatus !== 'verified') {
      throw new Error('VERIFICATION_REQUIRED: You must verify your identity before generating a transaction link.');
    }

    const feeCalc = calculateEscrowFee(
      data.amount,
      data.feeArrangement,
      data.feeArrangement === 'custom'
        ? { buyerPercent: data.customBuyerPercent || 50, sellerPercent: data.customSellerPercent || 50 }
        : undefined
    );

    if (feeCalc.isEnterprise) {
      throw new Error('ENTERPRISE_LIMIT: Transactions over ₦50,000,000 require Enterprise Sales approval.');
    }

    const isInitiatorBuyer = data.initiatorRole === 'buyer';
    const payerEmail = isInitiatorBuyer ? user.email : data.counterpartyEmail;
    const payeeEmail = isInitiatorBuyer ? data.counterpartyEmail : user.email;
    const payerName = isInitiatorBuyer ? user.name : (data.counterpartyName || data.counterpartyEmail.split('@')[0]);
    const payeeName = isInitiatorBuyer ? (data.counterpartyName || data.counterpartyEmail.split('@')[0]) : user.name;

    const id = `tx-${Math.floor(1000 + Math.random() * 9000)}`;
    const inviteToken = `inv-${id}-${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date().toISOString();

    const newTx: Transaction = {
      id,
      title: data.title,
      description: data.description,
      category: data.category,
      amount: data.amount,
      currency: 'NGN',
      status: 'pending',
      feeArrangement: data.feeArrangement,
      feeSplit: {
        buyerPercent: data.feeArrangement === 'custom' ? (data.customBuyerPercent || 50) : feeCalc.buyerFee ? (feeCalc.buyerFee / feeCalc.totalFee) * 100 : 50,
        sellerPercent: data.feeArrangement === 'custom' ? (data.customSellerPercent || 50) : feeCalc.sellerFee ? (feeCalc.sellerFee / feeCalc.totalFee) * 100 : 50,
      },
      totalFee: feeCalc.totalFee,
      buyerFee: feeCalc.buyerFee,
      sellerFee: feeCalc.sellerFee,
      buyerTotal: feeCalc.buyerTotal,
      sellerReceives: feeCalc.sellerReceives,
      initiatorId: user.id,
      initiatorRole: data.initiatorRole,
      initiatorName: user.name,
      initiatorEmail: user.email,
      initiatorVerified: true,
      counterpartyEmail: data.counterpartyEmail,
      counterpartyName: data.counterpartyName,
      payerEmail,
      payerName,
      payerVerified: isInitiatorBuyer ? true : false,
      payeeEmail,
      payeeName,
      payeeVerified: !isInitiatorBuyer ? true : false,
      inviteToken,
      createdAt: now,
      updatedAt: now,
      timeline: [
        { status: 'pending', label: 'Agreement Created', timestamp: now.replace('T', ' ').substring(0, 16), completed: true },
        { status: 'pending', label: 'Awaiting Counterparty Acceptance', timestamp: '-', completed: false },
        { status: 'funded', label: 'Escrow Funded', timestamp: '-', completed: false },
        { status: 'in_progress', label: 'Item/Service Delivery', timestamp: '-', completed: false },
        { status: 'released', label: 'Delivery Confirmed & Funds Released', timestamp: '-', completed: false },
      ],
      messages: [
        { id: `msg-${Date.now()}`, sender: user.name, text: `Created transaction "${data.title}" for ₦${data.amount.toLocaleString()}.`, timestamp: 'Just now' },
      ],
    };

    const list = getStoredTransactions();
    saveStoredTransactions([newTx, ...list]);
    return newTx;
  },

  async fundTransaction(id: string): Promise<Transaction> {
    await delay(300);
    const list = getStoredTransactions();
    const index = list.findIndex((t) => t.id === id);
    if (index === -1) throw new Error('Transaction not found');

    const tx = list[index];
    const now = new Date().toISOString();
    const updated: Transaction = {
      ...tx,
      status: 'funded',
      fundedAt: now,
      updatedAt: now,
      timeline: tx.timeline.map((item) =>
        item.label === 'Escrow Funded'
          ? { ...item, completed: true, timestamp: now.replace('T', ' ').substring(0, 16) }
          : item
      ),
    };

    list[index] = updated;
    saveStoredTransactions(list);
    return updated;
  },

  async releaseFunds(id: string): Promise<Transaction> {
    await delay(300);
    const list = getStoredTransactions();
    const index = list.findIndex((t) => t.id === id);
    if (index === -1) throw new Error('Transaction not found');

    const tx = list[index];
    const user = getStoredUser();

    // Checkpoint gate: Payee MUST be verified before funds release!
    const isCurrentUserPayee = tx.payeeEmail.toLowerCase() === user.email.toLowerCase();
    if (isCurrentUserPayee && user.kycStatus !== 'verified') {
      throw new Error('PAYEE_VERIFICATION_REQUIRED: You must complete verification before releasing or receiving funds.');
    }

    const now = new Date().toISOString();
    const updated: Transaction = {
      ...tx,
      status: 'released',
      releasedAt: now,
      updatedAt: now,
      timeline: tx.timeline.map((item) =>
        item.label.includes('Released') || item.label.includes('Confirmed')
          ? { ...item, completed: true, timestamp: now.replace('T', ' ').substring(0, 16) }
          : item
      ),
    };

    list[index] = updated;
    saveStoredTransactions(list);
    return updated;
  },
};
