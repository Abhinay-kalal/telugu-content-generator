import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home,
  LayoutDashboard, 
  Wand2, 
  LayoutGrid, 
  History, 
  Bookmark, 
  GraduationCap, 
  Building2, 
  Search, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { PageId } from '../../hooks/useCopilot';
import { cn } from '../../utils/cn';

interface SidebarProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  savedCount: number;
}

interface MenuItem {
  id: PageId;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  highlight?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onPageChange,
  isCollapsed,
  onToggleCollapse,
  savedCount,
}) => {
  const menuItems: MenuItem[] = [
    { id: 'landing', label: 'ల్యాండింగ్ పేజీ', icon: <Home className="w-4 h-4" /> },
    { id: 'dashboard', label: 'ప్రధాన వేదిక', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'generate', label: 'విషయ రూపకల్పన', icon: <Wand2 className="w-4 h-4" />, highlight: true },
    { id: 'templates', label: 'రచనా మూసలు', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'history', label: 'రచనా చరిత్ర', icon: <History className="w-4 h-4" /> },
    { id: 'saved', label: 'భద్రపరిచిన అంశాలు', icon: <Bookmark className="w-4 h-4" />, badge: savedCount > 0 ? savedCount : undefined },
    { id: 'teacher', label: 'బోధనా సహాయకి', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'business', label: 'వ్యాపార సహాయకి', icon: <Building2 className="w-4 h-4" /> },
    { id: 'seo', label: 'SEO సహాయకి', icon: <Search className="w-4 h-4" /> },
    { id: 'settings', label: 'అమరికలు', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 76 : 256 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="h-screen sticky top-0 left-0 bg-white border-r border-slate-200 flex flex-col justify-between z-30 select-none shrink-0 overflow-hidden shadow-sm"
    >
      {/* Top Header & Logo */}
      <div>
        <div className="p-4 flex items-center justify-between border-b border-slate-100">
          <div 
            onClick={() => onPageChange('dashboard')}
            className="flex items-center gap-3 cursor-pointer overflow-hidden group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-300 flex items-center justify-center text-slate-950 shrink-0 shadow-md group-hover:scale-105 transition-transform font-black text-sm">
              తె
            </div>

            <AnimatePresence>
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="whitespace-nowrap"
                >
                  <div className="flex items-center gap-1">
                    <h1 className="font-extrabold text-sm tracking-tight text-slate-900">తెలుగు AI</h1>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-amber-100 text-amber-700 border border-amber-300 rounded-md font-bold">ప్రో</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                    <span>సహాయక వ్యవస్థ</span>
                    <Zap className="w-2.5 h-2.5 text-orange-500" />
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={onToggleCollapse}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all hidden md:flex"
            title={isCollapsed ? 'నేవిగేషన్ ప్యానెల్ తెరవండి' : 'నేవిగేషన్ ప్యానెల్ మూసివేయండి'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Menu Links */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-180px)] custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 relative group',
                  isActive
                    ? 'bg-[#18181b] text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <span className={cn('shrink-0 transition-transform group-hover:scale-110', isActive ? 'text-amber-400' : 'text-slate-500 group-hover:text-orange-500')}>
                  {item.icon}
                </span>

                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="truncate flex-1 text-left font-sans"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {!isCollapsed && item.badge !== undefined && (
                  <span className="shrink-0 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}

                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amber-500 rounded-l-full"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile Status Widget */}
      <div className="p-3 border-t border-slate-100 bg-white">
        <div className="flex items-center gap-3 p-2 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
          <div className="relative shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-300 flex items-center justify-center font-black text-xs text-slate-950 shadow-sm">
              తె
            </div>
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>

          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden flex-1"
              >
                <h4 className="text-xs font-bold text-slate-900 truncate">తెలుగు రచయిత</h4>
                <p className="text-[10px] text-slate-500 truncate">ప్రో సభ్యత్వం • క్రియాశీలం</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
};
