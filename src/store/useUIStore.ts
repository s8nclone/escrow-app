import { create } from 'zustand';
import { Toast } from '@/types';

interface UIState {
  mobileSidebarOpen: boolean;
  activeFaqCategory: string;
  toasts: Toast[];
  isOnline: boolean;
  verificationModalOpen: boolean;
  verificationModalReason?: string;
  verificationModalOnSuccess?: () => void;
  
  toggleMobileSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  setActiveFaqCategory: (category: string) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setIsOnline: (online: boolean) => void;
  openVerificationModal: (reason?: string, onSuccess?: () => void) => void;
  closeVerificationModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileSidebarOpen: false,
  activeFaqCategory: 'general',
  toasts: [],
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  verificationModalOpen: false,
  verificationModalReason: undefined,
  verificationModalOnSuccess: undefined,

  toggleMobileSidebar: () => set((state) => ({ mobileSidebarOpen: !state.mobileSidebarOpen })),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  setActiveFaqCategory: (category) => set({ activeFaqCategory: category }),
  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  setIsOnline: (online) => set({ isOnline: online }),
  openVerificationModal: (reason, onSuccess) =>
    set({
      verificationModalOpen: true,
      verificationModalReason: reason,
      verificationModalOnSuccess: onSuccess,
    }),
  closeVerificationModal: () =>
    set({
      verificationModalOpen: false,
      verificationModalReason: undefined,
      verificationModalOnSuccess: undefined,
    }),
}));
