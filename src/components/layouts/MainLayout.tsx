import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { ToastContainer } from '../ui/ToastContainer';
import { useCopilot, PageId } from '../../hooks/useCopilot';

import { LandingPage } from '../../pages/LandingPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { GeneratorPage } from '../../pages/GeneratorPage';
import { TemplatesPage } from '../../pages/TemplatesPage';
import { HistoryPage } from '../../pages/HistoryPage';
import { SavedPage } from '../../pages/SavedPage';
import { TeacherAssistantPage } from '../../pages/TeacherAssistantPage';
import { BusinessAssistantPage } from '../../pages/BusinessAssistantPage';
import { SEOAssistantPage } from '../../pages/SEOAssistantPage';
import { SettingsPage } from '../../pages/SettingsPage';

export const MainLayout: React.FC = () => {
  const {
    activePage,
    setActivePage,
    searchQuery,
    setSearchQuery,
    selectedTemplate,
    history,
    savedItems,
    templates,
    notifications,
    systemStatus,
    toasts,
    showToast,
    removeToast,
    addGeneratedOutput,
    toggleSaveOutput,
    deleteHistoryItem,
    toggleFavoriteTemplate,
    markNotificationsRead,
    selectTemplateAndNavigate,
  } = useCopilot();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const renderActivePage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage onNavigate={setActivePage} showToast={showToast} />;
      case 'dashboard':
        return (
          <DashboardPage
            templates={templates}
            history={history}
            savedCount={savedItems.length}
            onNavigate={setActivePage}
            onSelectTemplate={selectTemplateAndNavigate}
          />
        );
      case 'generate':
        return (
          <GeneratorPage
            templates={templates}
            selectedTemplate={selectedTemplate}
            onAddOutput={addGeneratedOutput}
            onToggleSave={toggleSaveOutput}
            showToast={showToast}
          />
        );
      case 'templates':
        return (
          <TemplatesPage
            templates={templates}
            onSelectTemplate={selectTemplateAndNavigate}
            onToggleFavorite={toggleFavoriteTemplate}
          />
        );
      case 'history':
        return (
          <HistoryPage
            history={history}
            onToggleSave={toggleSaveOutput}
            onDeleteItem={deleteHistoryItem}
            onNavigate={setActivePage}
            showToast={showToast}
          />
        );
      case 'saved':
        return (
          <SavedPage
            savedItems={savedItems}
            onToggleSave={toggleSaveOutput}
            onNavigate={setActivePage}
            showToast={showToast}
          />
        );
      case 'teacher':
        return <TeacherAssistantPage showToast={showToast} />;
      case 'business':
        return <BusinessAssistantPage showToast={showToast} />;
      case 'seo':
        return <SEOAssistantPage showToast={showToast} />;
      case 'settings':
        return <SettingsPage systemStatus={systemStatus} showToast={showToast} />;
      default:
        return (
          <DashboardPage
            templates={templates}
            history={history}
            savedCount={savedItems.length}
            onNavigate={setActivePage}
            onSelectTemplate={selectTemplateAndNavigate}
          />
        );
    }
  };

  if (activePage === 'landing') {
    return (
      <div className="w-screen h-screen overflow-y-auto bg-gradient-to-b from-[#bde4f7] via-[#e3f2fd] to-[#f8fafc]">
        <LandingPage onNavigate={setActivePage} showToast={showToast} />
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-gradient-to-b from-[#daeef9] via-[#edf6fd] to-[#f5faff] text-slate-900 overflow-hidden font-sans">
      {/* Left Sidebar (Desktop Fixed / Collapsible) */}
      <div className="hidden md:block shrink-0 h-full">
        <Sidebar
          activePage={activePage}
          onPageChange={setActivePage}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          savedCount={savedItems.length}
        />
      </div>

      {/* Mobile Drawer Overlay Sidebar */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative z-10 w-72 h-full bg-white"
            >
              <Sidebar
                activePage={activePage}
                onPageChange={(page) => {
                  setActivePage(page);
                  setIsMobileSidebarOpen(false);
                }}
                isCollapsed={false}
                onToggleCollapse={() => setIsMobileSidebarOpen(false)}
                savedCount={savedItems.length}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Right Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Sticky Top Navbar */}
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkNotificationsRead={markNotificationsRead}
          onNavigate={setActivePage}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        {/* Main Workspace (Scrolls independently) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {renderActivePage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Toast Notification Container */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
};
