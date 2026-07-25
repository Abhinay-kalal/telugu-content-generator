import React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'emerald' | 'rose' | 'amber' | 'blue' | 'gray';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'purple',
  size = 'sm',
  className,
}) => {
  const variants = {
    purple: 'bg-[#7C3AED]/15 text-[#A855F7] border-[#7C3AED]/30',
    emerald: 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30',
    rose: 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    gray: 'bg-[#27272A] text-[#9CA3AF] border-[#3F3F46]',
  };

  const sizes = {
    sm: 'text-xs px-2.5 py-0.5 rounded-full font-medium border',
    md: 'text-sm px-3 py-1 rounded-full font-medium border',
  };

  return (
    <span className={cn('inline-flex items-center gap-1 leading-none tracking-wide select-none', variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
};
