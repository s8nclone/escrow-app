import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FeeArrangement, FeeSplit } from '@/types';

interface TransactionDraft {
  step: number;
  title: string;
  description: string;
  category: string;
  initiatorRole: 'buyer' | 'seller';
  counterpartyEmail: string;
  counterpartyName: string;
  amount: number;
  feeArrangement: FeeArrangement;
  customBuyerPercent: number;
  customSellerPercent: number;
}

interface TransactionDraftState {
  draft: TransactionDraft;
  setDraft: (data: Partial<TransactionDraft>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
}

const initialDraft: TransactionDraft = {
  step: 1,
  title: '',
  description: '',
  category: 'General Goods',
  initiatorRole: 'buyer',
  counterpartyEmail: '',
  counterpartyName: '',
  amount: 50000,
  feeArrangement: 'buyer_pays',
  customBuyerPercent: 50,
  customSellerPercent: 50,
};

export const useTransactionDraftStore = create<TransactionDraftState>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (data) =>
        set((state) => ({
          draft: { ...state.draft, ...data },
        })),
      setStep: (step) =>
        set((state) => ({
          draft: { ...state.draft, step },
        })),
      resetDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: 'secure_escrow_tx_draft',
    }
  )
);
