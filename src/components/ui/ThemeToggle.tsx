import React from 'react';
import { Moon, Sparkles } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#27272A] text-xs font-medium text-white shadow-inner select-none">
      <Moon className="w-3.5 h-3.5 text-[#A855F7]" />
      <span className="hidden sm:inline text-xs text-[#9CA3AF]">డార్క్ మోడ్</span>
      <Sparkles className="w-3 h-3 text-[#10B981] animate-pulse" />
    </div>
  );
};
