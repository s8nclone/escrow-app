'use client';

import React from 'react';
import { useUIStore } from '@/store/useUIStore';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const toasts = useUIStore((state) => state.toasts);
  const removeToast = useUIStore((state) => state.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={cn(
              'pointer-events-auto flex items-start gap-3 p-4 rounded-lg border shadow-xl text-sm font-medium transition-all duration-300 animate-in slide-in-from-bottom-5',
              isSuccess && 'bg-white border-accent text-dark',
              isError && 'bg-white border-red-500 text-dark',
              !isSuccess && !isError && 'bg-white border-primary text-dark'
            )}
          >
            {isSuccess && <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />}
            {isError && <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />}
            {!isSuccess && !isError && <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />}
            
            <div className="flex-1 leading-snug">{toast.message}</div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-dark-muted hover:text-dark p-0.5 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
