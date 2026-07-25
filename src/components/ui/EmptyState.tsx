import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { History, Bookmark, Sparkles, LayoutGrid, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  type: 'history' | 'saved' | 'generator' | 'templates';
  onAction?: () => void;
  title?: string;
  description?: string;
  actionText?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type,
  onAction,
  title,
  description,
  actionText,
}) => {
  const configs = {
    history: {
      icon: <History className="w-10 h-10 text-[#A855F7]" />,
      defaultTitle: 'రచనా చరిత్ర ఖాళీగా ఉంది',
      defaultDesc: 'మీరు ఇంకా ఎటువంటి రచనలు రూపొందించలేదు. నూతన రచనను ఇప్పుడే ప్రారంభించండి!',
      defaultAction: 'విషయాంశాన్ని రూపొందించండి',
    },
    saved: {
      icon: <Bookmark className="w-10 h-10 text-[#10B981]" />,
      defaultTitle: 'భద్రపరిచిన రచనలు లేవు',
      defaultDesc: 'మీరు ఆమోదించిన రచనలను భద్రపరిస్తే అవి ఇక్కడ దర్శనమిస్తాయి.',
      defaultAction: 'రచనా మూసలను చూడండి',
    },
    generator: {
      icon: <Sparkles className="w-10 h-10 text-[#7C3AED]" />,
      defaultTitle: 'నూతన రచనను ప్రారంభించండి! 🪄',
      defaultDesc: 'రచనా మూసను ఎంచుకుని లేదా మీ ముఖ్యాంశాలను నమోదు చేసి రచనను రూపొందించండి.',
      defaultAction: 'విషయాంశాన్ని రూపొందించండి',
    },
    templates: {
      icon: <LayoutGrid className="w-10 h-10 text-amber-400" />,
      defaultTitle: 'కావలసిన మూస లభించలేదు',
      defaultDesc: 'మీ శోధన కీవర్డ్ లేదా విభాగాన్ని మార్చి మరొకసారి ప్రయత్నించండి.',
      defaultAction: 'శోధనను పునఃప్రారంభించండి',
    },
  };

  const config = configs[type];

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-[#111827]/40 border border-[#27272A] my-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-20 h-20 rounded-2xl bg-[#1F2937]/80 border border-[#3F3F46] flex items-center justify-center mb-4 shadow-glass-card"
      >
        {config.icon}
      </motion.div>

      <h3 className="text-lg font-bold text-white mb-2">{title || config.defaultTitle}</h3>
      <p className="text-sm text-[#9CA3AF] max-w-sm mb-6 leading-relaxed">
        {description || config.defaultDesc}
      </p>

      {onAction && (
        <Button
          onClick={onAction}
          variant="gradient"
          size="md"
          rightIcon={<ArrowRight className="w-4 h-4" />}
        >
          {actionText || config.defaultAction}
        </Button>
      )}
    </div>
  );
};
