import { useState, useEffect, useCallback } from 'react';
import { 
  GeneratedOutput, 
  Template, 
  NotificationItem, 
  SystemStatus 
} from '../types/copilot';
import { 
  INITIAL_TEMPLATES, 
  INITIAL_HISTORY, 
  INITIAL_SYSTEM_STATUS, 
  INITIAL_NOTIFICATIONS 
} from '../services/mockData';

export type PageId = 
  | 'landing'
  | 'dashboard'
  | 'generate'
  | 'templates'
  | 'history'
  | 'saved'
  | 'teacher'
  | 'business'
  | 'seo'
  | 'settings';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export function useCopilot() {
  const [activePage, setActivePage] = useState<PageId>('landing');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  // Persistence keys
  const [history, setHistory] = useState<GeneratedOutput[]>(() => {
    try {
      const saved = localStorage.getItem('telugu_ai_history');
      return saved ? JSON.parse(saved) : INITIAL_HISTORY;
    } catch {
      return INITIAL_HISTORY;
    }
  });

  const [templates, setTemplates] = useState<Template[]>(() => {
    try {
      const saved = localStorage.getItem('telugu_ai_templates');
      return saved ? JSON.parse(saved) : INITIAL_TEMPLATES;
    } catch {
      return INITIAL_TEMPLATES;
    }
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem('telugu_ai_notifications');
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [systemStatus] = useState<SystemStatus>(INITIAL_SYSTEM_STATUS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('telugu_ai_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('telugu_ai_templates', JSON.stringify(templates));
    } catch (e) {
      console.error(e);
    }
  }, [templates]);

  useEffect(() => {
    try {
      localStorage.setItem('telugu_ai_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.error(e);
    }
  }, [notifications]);

  // Toast Notification handler
  const showToast = useCallback((title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = 'toast-' + Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Add generated output to history and optionally saved list
  const addGeneratedOutput = useCallback((output: GeneratedOutput, autoSave = false) => {
    const newOutput = { ...output, isSaved: autoSave };
    setHistory((prev) => [newOutput, ...prev]);

    // Push system notification
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `✨ కొత్త కంటెంట్ తయారైంది`,
      message: `${output.title} విజయవంతంగా క్రియేట్ చేయబడింది.`,
      time: 'ఇప్పుడే',
      read: false,
      type: 'generation',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  // Toggle Save status of a generated item
  const toggleSaveOutput = useCallback((id: string) => {
    setHistory((prev) => 
      prev.map((item) => {
        if (item.id === id) {
          const nextSaved = !item.isSaved;
          showToast(
            nextSaved ? 'లైబ్రరీకి సేవ్ అయ్యింది' : 'సేవ్ చేసిన వాటి నుండి తీసివేయబడింది',
            nextSaved ? `"${item.title.slice(0, 25)}..." మీ సేవ్ కంటెంట్‌కి జత చేయబడింది.` : 'ఐటమ్ తీసివేయబడింది.',
            nextSaved ? 'success' : 'info'
          );
          return { ...item, isSaved: nextSaved };
        }
        return item;
      })
    );
  }, [showToast]);

  // Delete from history
  const deleteHistoryItem = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    showToast('డిలీట్ అయ్యింది', 'కంటెంట్ హిస్టరీ నుండి తీసివేయబడింది.', 'info');
  }, [showToast]);

  // Toggle Favorite Template
  const toggleFavoriteTemplate = useCallback((id: string) => {
    setTemplates((prev) =>
      prev.map((tpl) => {
        if (tpl.id === id) {
          const nextFav = !tpl.isFavorite;
          showToast(
            nextFav ? 'ఫేవరెట్‌కి జత చేయబడింది' : 'ఫేవరెట్ తీసివేయబడింది',
            `టెంప్లేట్ "${tpl.title}" అప్‌డేట్ అయ్యింది.`,
            'info'
          );
          return { ...tpl, isFavorite: nextFav };
        }
        return tpl;
      })
    );
  }, [showToast]);

  // Mark all notifications as read
  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // Navigate to generator with template preloaded
  const selectTemplateAndNavigate = useCallback((template: Template) => {
    setSelectedTemplate(template);
    setActivePage('generate');
    showToast('టెంప్లేట్ లోడ్ అయ్యింది', `"${template.title}" జనరేటర్‌లో లోడ్ చేయబడింది.`, 'info');
  }, [showToast]);

  // Saved items list filter derived from history
  const savedItems = history.filter((item) => item.isSaved);

  return {
    activePage,
    setActivePage,
    searchQuery,
    setSearchQuery,
    selectedTemplate,
    setSelectedTemplate,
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
  };
}
