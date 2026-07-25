import React, { useState } from 'react';
import { 
  History as HistoryIcon, 
  Trash2, 
  Copy, 
  Bookmark, 
  Eye, 
  Calendar, 
  Check,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { SearchBar } from '../components/ui/SearchBar';
import { MarkdownViewer } from '../components/ui/MarkdownViewer';
import { GeneratedOutput } from '../types/copilot';
import { PageId } from '../hooks/useCopilot';
import { copyToClipboard } from '../services/exportService';
import { EmptyState } from '../components/ui/EmptyState';

interface HistoryPageProps {
  history: GeneratedOutput[];
  onToggleSave: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onNavigate: (page: PageId) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  history,
  onToggleSave,
  onDeleteItem,
  onNavigate,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [previewItem, setPreviewItem] = useState<GeneratedOutput | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHistory = history.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.platform.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleCopy = async (id: string, text: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    showToast('కాపీ చేయబడింది', 'రచన క్లిప్‌బోర్డ్‌కి కాపీ చేయబడింది!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27272A] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-xs font-semibold text-[#10B981] mb-2">
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>రచనా శీర్షికల నివేదిక</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">రచనా చరిత్ర</h1>
          <p className="text-sm text-[#9CA3AF]">
            మీరు గతంలో రూపొందించిన అన్ని కృత్రిమ మేధ రచనలను ఇక్కడ పరిశీలించవచ్చు, ప్రతిని కాపీ చేయవచ్చు లేదా తొలగించవచ్చు
          </p>
        </div>

        <div className="w-full md:w-72">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="రచనా చరిత్రలో వెతకండి..."
          />
        </div>
      </div>

      {/* Timeline List Container */}
      {filteredHistory.length === 0 ? (
        <EmptyState
          type="history"
          onAction={() => onNavigate('generate')}
        />
      ) : (
        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#27272A]">
          {filteredHistory.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline Node Icon */}
              <div className="absolute -left-[30px] top-4 w-4 h-4 rounded-full bg-[#7C3AED] border-4 border-[#09090B] shadow-glow-primary group-hover:scale-125 transition-transform" />

              <Card variant="default" className="hover:border-[#7C3AED]/50 transition-all duration-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#27272A]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="purple">{item.category.toUpperCase()}</Badge>
                    <Badge variant="emerald">{item.platform}</Badge>
                    <Badge variant="amber">{item.language.toUpperCase()}</Badge>
                    <span className="text-xs text-[#6B7280] flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {item.createdAt}
                    </span>
                  </div>

                  {/* Actions Header Toolbar */}
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setPreviewItem(item)}
                      variant="ghost"
                      size="sm"
                      leftIcon={<Eye className="w-3.5 h-3.5" />}
                    >
                      వీక్షించండి
                    </Button>

                    <Button
                      onClick={() => handleCopy(item.id, `${item.title}\n\n${item.content}`)}
                      variant="ghost"
                      size="sm"
                      leftIcon={copiedId === item.id ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    >
                      {copiedId === item.id ? 'కాపీ చేయబడింది' : 'ప్రతి తీసుకోండి'}
                    </Button>

                    <Button
                      onClick={() => onToggleSave(item.id)}
                      variant={item.isSaved ? 'accent' : 'outline'}
                      size="sm"
                      leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                    >
                      {item.isSaved ? 'భద్రపరచబడింది' : 'భద్రపరచండి'}
                    </Button>

                    <Button
                      onClick={() => onDeleteItem(item.id)}
                      variant="ghost"
                      size="sm"
                      className="hover:text-rose-400"
                      title="తొలగించండి"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-[#9CA3AF] line-clamp-3 leading-relaxed font-sans">
                    {item.content}
                  </p>
                </div>

                {item.hashtags && item.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#27272A]/50">
                    {item.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-[11px] text-[#10B981] font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>
      )}

      {/* Detail Preview Modal */}
      <Modal
        isOpen={!!previewItem}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title || 'రచనా వీక్షణ'}
        subtitle={`విభాగం: ${previewItem?.category} • ప్రసార వేదిక: ${previewItem?.platform}`}
        maxWidth="xl"
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="p-4 bg-[#09090B] border border-[#27272A] rounded-xl">
              <MarkdownViewer content={previewItem.content} />
            </div>

            {previewItem.callToAction && (
              <div className="p-3 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-xs font-medium text-white">
                <span className="text-[#A855F7] font-bold">చర్య ప్రతిస్పందన:</span> {previewItem.callToAction}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button
                onClick={() => handleCopy(previewItem.id, previewItem.content)}
                variant="gradient"
                size="sm"
                leftIcon={<Copy className="w-3.5 h-3.5" />}
              >
                రచనను కాపీ చేయండి
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
