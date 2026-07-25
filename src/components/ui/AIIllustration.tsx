import React from 'react';
import { motion } from 'framer-motion';
import { Wand2, Sparkles, MessageSquareCode, BrainCircuit } from 'lucide-react';

export const AIIllustration: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute w-64 h-64 bg-[#7C3AED]/20 rounded-full blur-3xl -top-10 -left-10 pointer-events-none" />
      <div className="absolute w-64 h-64 bg-[#10B981]/15 rounded-full blur-3xl -bottom-10 -right-10 pointer-events-none" />

      {/* Hero Holographic Center Icon */}
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-[#111827] via-[#1F2937] to-[#09090B] border border-[#7C3AED]/40 shadow-glow-primary flex items-center justify-center relative mb-6"
      >
        <Wand2 className="w-12 h-12 text-[#A855F7]" />
        
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-3 -left-3 bg-[#10B981] p-2 rounded-2xl shadow-glow-accent"
        >
          <Sparkles className="w-4 h-4 text-white" />
        </motion.div>

        <div className="absolute -bottom-3 -right-3 bg-[#7C3AED] p-2 rounded-2xl shadow-glow-primary">
          <BrainCircuit className="w-4 h-4 text-white" />
        </div>
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-2">
        మీ రచన ఇక్కడ ప్రదర్శించబడుతుంది 🪄
      </h3>
      <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed mb-6">
        ఎడమ వైపు ఎంపికలను ఎంచుకుని{' '}
        <span className="text-[#A855F7] font-semibold">విషయాంశాన్ని రూపొందించండి</span>{' '}
        బటన్ నొక్కండి — ప్రామాణిక తెలుగులో శీర్షికలు, ప్రసంగ పాఠాలు, బోధనాంశాలు & వాణిజ్య ప్రకటనలు సిద్ధమవుతాయి!
      </p>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-2 max-w-md">
        <span className="px-3 py-1 bg-[#111827] border border-[#27272A] rounded-full text-xs text-[#9CA3AF] flex items-center gap-1.5">
          <MessageSquareCode className="w-3.5 h-3.5 text-[#10B981]" />
          తెలుగు & ఆంగ్లం
        </span>
        <span className="px-3 py-1 bg-[#111827] border border-[#27272A] rounded-full text-xs text-[#9CA3AF] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
          హ్యాష్‌ట్యాగ్‌లు & SEO కీవర్డ్లు
        </span>
        <span className="px-3 py-1 bg-[#111827] border border-[#27272A] rounded-full text-xs text-[#9CA3AF] flex items-center gap-1.5">
          <Wand2 className="w-3.5 h-3.5 text-[#7C3AED]" />
          PDF & TXT దిగుమతి
        </span>
      </div>
    </div>
  );
};
