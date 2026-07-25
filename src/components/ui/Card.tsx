import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

export interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'glass' | 'gradient-border' | 'hover-lift';
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  children,
  className,
  ...props
}) => {
  const baseClasses = 'bg-white/95 border border-slate-200/90 rounded-3xl p-6 shadow-sm transition-all duration-300 relative overflow-hidden text-slate-900';

  const variantClasses = {
    default: 'hover:border-slate-300',
    glass: 'bg-white/80 backdrop-blur-xl border-slate-200/80 shadow-xs',
    'gradient-border': 'bg-white border-t-4 border-t-amber-500 border-slate-200',
    'hover-lift': 'hover:-translate-y-1.5 hover:border-amber-400 hover:shadow-xl cursor-pointer',
  };

  return (
    <motion.div
      className={cn(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};
