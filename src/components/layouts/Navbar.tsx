import React, { useState } from 'react';
import { 
  Bell, 
  Settings, 
  Sparkles, 
  Menu, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { SearchBar } from '../ui/SearchBar';
import { ThemeToggle } from '../ui/ThemeToggle';
import { NotificationItem } from '../../types/copilot';
import { PageId } from '../../hooks/useCopilot';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationsRead: () => void;
  onNavigate: (page: PageId) => void;
  onToggleMobileSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  notifications,
  onMarkNotificationsRead,
  onNavigate,
  onToggleMobileSidebar,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-20 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/80 text-slate-900 shadow-xs px-4 md:px-6 py-3 flex items-center justify-between gap-4">
      {/* Left Mobile Menu Toggle + Global Search */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden text-slate-700 hover:text-slate-900 p-2 rounded-xl bg-slate-100 border border-slate-200"
        >
          <Menu className="w-5 h-5" />
        </button>

        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="రచనా మూసలను వెతకండి..."
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {/* Status Indicator Pill */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>తెలుగు AI ఇంజిన్ సంసిద్ధంగా ఉంది</span>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (unreadCount > 0) onMarkNotificationsRead();
            }}
            className="relative text-slate-700 hover:text-slate-900 p-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all"
            title="తాజా సమాచారం (నోటిఫికేషన్లు)"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden text-slate-900"
              >
                <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <h3 className="text-xs font-bold text-slate-900">తాజా సమాచారం</h3>
                  </div>
                  <span className="text-[10px] text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full font-semibold">
                    మొత్తం {notifications.length}
                  </span>
                </div>

                <div className="max-h-72 overflow-y-auto custom-scrollbar divide-y divide-slate-100">
                  {notifications.map((item) => (
                    <div key={item.id} className="p-3 hover:bg-slate-50 transition-colors flex items-start gap-2.5">
                      <div className="mt-0.5 p-1 rounded-lg bg-amber-100 text-amber-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xs font-semibold text-slate-900">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 mt-0.5">{item.message}</p>
                        <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" /> {item.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Settings */}
        <button
          onClick={() => onNavigate('settings')}
          className="text-slate-700 hover:text-slate-900 p-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all"
          title="అమరికలు"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Profile Avatar */}
        <div 
          onClick={() => onNavigate('settings')}
          className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-300 p-[1px] shadow-sm transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#18181b] rounded-[11px] flex items-center justify-center font-bold text-xs text-white">
              తె
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-900 transition-colors hidden sm:block" />
        </div>
      </div>
    </header>
  );
};
