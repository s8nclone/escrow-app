import { BankAccount, WalletBalances } from '@/types';
import { AddBankAccountFormData, WithdrawFormData } from '@/lib/validators/wallet';
import { initialMockBankAccounts, initialMockBalances } from './mockData';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
const BANKS_KEY = 'secure_escrow_mock_banks';
const BALANCES_KEY = 'secure_escrow_mock_balances';

export const walletApi = {
  async getBalances(): Promise<WalletBalances> {
    await delay(150);
    if (typeof window === 'undefined') return initialMockBalances;
    const stored = localStorage.getItem(BALANCES_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    localStorage.setItem(BALANCES_KEY, JSON.stringify(initialMockBalances));
    return initialMockBalances;
  },

  async getBankAccounts(): Promise<BankAccount[]> {
    await delay(150);
    if (typeof window === 'undefined') return initialMockBankAccounts;
    const stored = localStorage.getItem(BANKS_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    localStorage.setItem(BANKS_KEY, JSON.stringify(initialMockBankAccounts));
    return initialMockBankAccounts;
  },

  async addBankAccount(data: AddBankAccountFormData): Promise<BankAccount> {
    await delay(300);
    const newBank: BankAccount = {
      id: `bnk-${Date.now()}`,
      bankName: data.bankName,
      bankCode: data.bankCode,
      accountNumber: data.accountNumber,
      accountName: data.accountName.toUpperCase(),
      isDefault: false,
    };

    let list = initialMockBankAccounts;
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(BANKS_KEY);
      list = stored ? JSON.parse(stored) : initialMockBankAccounts;
      list = [newBank, ...list];
      localStorage.setItem(BANKS_KEY, JSON.stringify(list));
    }
    return newBank;
  },

  async withdraw(data: WithdrawFormData): Promise<{ success: boolean; message: string; newBalance: number }> {
    await delay(400);
    const balances = await this.getBalances();
    if (data.amount > balances.available) {
      throw new Error('Insufficient available balance for withdrawal.');
    }

    const updatedBalances: WalletBalances = {
      ...balances,
      available: balances.available - data.amount,
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem(BALANCES_KEY, JSON.stringify(updatedBalances));
    }

    return {
      success: true,
      message: `Successfully initiated withdrawal of ₦${data.amount.toLocaleString()}`,
      newBalance: updatedBalances.available,
    };
  },
};
