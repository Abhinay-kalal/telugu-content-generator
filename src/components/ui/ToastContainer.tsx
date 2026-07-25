import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react';
import { ToastMessage } from '../../hooks/useCopilot';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#10B981]" />,
    info: <Info className="w-5 h-5 text-[#A855F7]" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400" />,
    error: <XCircle className="w-5 h-5 text-[#EF4444]" />,
  };

  const borders = {
    success: 'border-[#10B981]/40',
    info: 'border-[#A855F7]/40',
    warning: 'border-amber-400/40',
    error: 'border-[#EF4444]/40',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className={`pointer-events-auto bg-[#111827]/95 border ${borders[toast.type]} backdrop-blur-xl p-4 rounded-xl shadow-2xl flex items-start gap-3`}
          >
            <div className="shrink-0 mt-0.5">{icons[toast.type]}</div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">{toast.title}</h4>
              <p className="text-xs text-[#9CA3AF] mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => onRemove(toast.id)}
              className="text-[#9CA3AF] hover:text-white p-1 rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
