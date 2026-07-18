import { create } from 'zustand';
import { Toast } from '@/types';

interface UIState {
  mobileNavOpen: boolean;
  activeFaqCategory: string;
  toasts: Toast[];
  toggleMobileNav: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setActiveFaqCategory: (category: string) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  activeFaqCategory: 'general',
  toasts: [],
  toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  setActiveFaqCategory: (category) => set({ activeFaqCategory: category }),
  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) })),
}));
