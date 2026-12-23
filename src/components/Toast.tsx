import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 sm:left-6 sm:translate-x-0 flex items-center gap-2.5 border border-[#A98760]/50 bg-[#191B1D]/96 px-5 py-3 text-[13px] font-medium text-[#E8E1D5] shadow-2xl backdrop-blur-md animate-fade-up"
    >
      <Check className="h-4 w-4 text-[#C4A57E] shrink-0" />
      <span className="whitespace-nowrap">{message}</span>
    </div>
  );
};
