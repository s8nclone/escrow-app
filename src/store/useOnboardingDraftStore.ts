import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserRoleChoice } from '@/types';

interface OnboardingState {
  step: number;
  userRole?: UserRoleChoice;
  displayName: string;
  avatarUrl?: string;
  isComplete: boolean;
  setRole: (role: UserRoleChoice) => void;
  setProfileInfo: (info: { displayName?: string; avatarUrl?: string }) => void;
  setStep: (step: number) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

export const useOnboardingDraftStore = create<OnboardingState>()(
  persist(
    (set) => ({
      step: 1,
      userRole: undefined,
      displayName: '',
      avatarUrl: undefined,
      isComplete: false,
      setRole: (role) => set({ userRole: role, step: 2 }),
      setProfileInfo: (info) =>
        set((state) => ({
          displayName: info.displayName ?? state.displayName,
          avatarUrl: info.avatarUrl ?? state.avatarUrl,
        })),
      setStep: (step) => set({ step }),
      completeOnboarding: () => set({ isComplete: true }),
      resetOnboarding: () =>
        set({
          step: 1,
          userRole: undefined,
          displayName: '',
          avatarUrl: undefined,
          isComplete: false,
        }),
    }),
    {
      name: 'secure_escrow_onboarding',
    }
  )
);
