import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface VerificationDraft {
  step: number;
  documentType: 'passport' | 'national_id' | 'driver_license' | 'bvn_nin' | 'utility_bill';
  documentNumber: string;
  documentFrontUrl: string;
  documentBackUrl: string;
  selfieUrl: string;
  status: 'draft' | 'submitting' | 'pending_review' | 'verified';
}

interface VerificationDraftState {
  draft: VerificationDraft;
  setDraft: (data: Partial<VerificationDraft>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
}

const initialDraft: VerificationDraft = {
  step: 1,
  documentType: 'national_id',
  documentNumber: '',
  documentFrontUrl: '',
  documentBackUrl: '',
  selfieUrl: '',
  status: 'draft',
};

export const useVerificationDraftStore = create<VerificationDraftState>()(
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
      name: 'secure_escrow_kyc_draft',
    }
  )
);
