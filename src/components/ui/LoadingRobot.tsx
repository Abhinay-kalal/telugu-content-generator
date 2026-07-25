import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Cpu, Zap } from 'lucide-react';

interface LoadingRobotProps {
  progressText?: string;
}

const TIPS = [
  'తెలుగు AI ప్రాసెస్ చేస్తోంది... (ప్రామాణిక పత్రికా భాషా శైలి)',
  'SEO కీవర్డ్లు & ప్రాచుర్యం పొందిన హ్యాష్‌ట్యాగ్‌లు జతచేయబడుతున్నాయి...',
  'ఉత్తమ శ్రేణి రచనలు రూపొందుతున్నాయి... (స్పష్టమైన వాక్యాల నిర్మాణం)',
  'తెలుగు AI సహాయకి మీ రచనను పూర్తి చేస్తోంది... (కొద్ది క్షణాల్లో సిద్ధం!)',
];

export const LoadingRobot: React.FC<LoadingRobotProps> = ({ progressText }) => {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[350px]">
      {/* Animated Glowing Robot Container */}
      <div className="relative mb-6">
        {/* Glow halo */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-4 bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#10B981] rounded-full blur-xl"
        />

        {/* Robot Sphere */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-24 h-24 bg-[#111827] border-2 border-[#7C3AED] rounded-3xl flex items-center justify-center shadow-2xl"
        >
          <Bot className="w-12 h-12 text-[#A855F7] animate-pulse" />
          
          {/* Antennas & Sparks */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-2 -right-2 bg-[#10B981] p-1.5 rounded-full text-white shadow-glow-accent"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
          <div className="absolute -bottom-1 -left-1 bg-[#7C3AED] p-1 rounded-full text-white">
            <Cpu className="w-3 h-3" />
          </div>
        </motion.div>
      </div>

      {/* Main Title with Animated Dots */}
      <div className="flex items-center gap-2 text-lg font-bold text-white mb-2 font-sans">
        <Zap className="w-5 h-5 text-[#10B981] animate-bounce" />
        <span>విషయాంశం రూపుదిద్దుకుంటోంది</span>
        <span className="flex gap-1 text-[#A855F7]">
          <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }}>.</motion.span>
          <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>.</motion.span>
          <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>.</motion.span>
        </span>
      </div>

      <p className="text-xs text-[#9CA3AF] max-w-sm mb-6 h-8 flex items-center justify-center transition-all duration-300 font-sans">
        {progressText || TIPS[tipIndex]}
      </p>

      {/* Animated Shimmer Progress Bar */}
      <div className="w-64 h-2 bg-[#27272A] rounded-full overflow-hidden relative shadow-inner mb-6">
        <motion.div
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#10B981] rounded-full"
        />
      </div>

      {/* Skeleton Mock Shimmer */}
      <div className="w-full max-w-md space-y-3 opacity-60">
        <div className="h-4 bg-gradient-to-r from-[#1F2937] via-[#374151] to-[#1F2937] rounded-md animate-shimmer" />
        <div className="h-4 w-4/5 bg-gradient-to-r from-[#1F2937] via-[#374151] to-[#1F2937] rounded-md animate-shimmer" />
        <div className="h-4 w-3/5 bg-gradient-to-r from-[#1F2937] via-[#374151] to-[#1F2937] rounded-md animate-shimmer" />
      </div>
    </div>
  );
};
