import { create } from 'zustand';

interface UIState {
  mobileNavOpen: boolean;
  activeFaqCategory: string;
  setMobileNavOpen: (open: boolean) => void;
  setActiveFaqCategory: (category: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  activeFaqCategory: 'General',
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  setActiveFaqCategory: (category) => set({ activeFaqCategory: category }),
}));
