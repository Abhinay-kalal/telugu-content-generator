import React, { useState } from 'react';
import { 
  Bookmark, 
  Copy, 
  Trash2, 
  Download, 
  Check, 
  Eye,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SearchBar } from '../components/ui/SearchBar';
import { Modal } from '../components/ui/Modal';
import { MarkdownViewer } from '../components/ui/MarkdownViewer';
import { GeneratedOutput } from '../types/copilot';
import { PageId } from '../hooks/useCopilot';
import { copyToClipboard, downloadAsTxt, downloadAsPdf } from '../services/exportService';
import { EmptyState } from '../components/ui/EmptyState';

interface SavedPageProps {
  savedItems: GeneratedOutput[];
  onToggleSave: (id: string) => void;
  onNavigate: (page: PageId) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const SavedPage: React.FC<SavedPageProps> = ({
  savedItems,
  onToggleSave,
  onNavigate,
  showToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<GeneratedOutput | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = savedItems.filter((item) => {
    return (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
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
            <Bookmark className="w-3.5 h-3.5" />
            <span>భద్రపరిచిన నిధి</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">భద్రపరిచిన రచనలు</h1>
          <p className="text-sm text-[#9CA3AF]">
            మీరు ఆమోదించి భద్రపరిచిన ప్రచారాలు, ప్రసంగ పాఠాలు మరియు బోధనా అంశాలు ఇక్కడ సురక్షితంగా ఉన్నాయి
          </p>
        </div>

        <div className="w-full md:w-72">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="భద్రపరిచిన రచనలలో వెతకండి..."
          />
        </div>
      </div>

      {/* Pinterest Masonry Style Grid */}
      {filteredItems.length === 0 ? (
        <EmptyState
          type="saved"
          onAction={() => onNavigate('templates')}
        />
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item) => (
            <div key={item.id} className="break-inside-avoid">
              <Card variant="glass" className="hover:border-[#7C3AED]/50 transition-all duration-300 group p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#27272A]/50">
                  <Badge variant="emerald">{item.category.toUpperCase()}</Badge>
                  <span className="text-[10px] text-[#6B7280]">{item.createdAt}</span>
                </div>

                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#A855F7] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#9CA3AF] line-clamp-4 leading-relaxed mb-4">
                  {item.content}
                </p>

                {/* Hashtag pills */}
                {item.hashtags && item.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.hashtags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Card Actions Footer */}
                <div className="pt-3 border-t border-[#27272A]/50 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setActiveItem(item)}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors"
                      title="సంపూర్ణ రచనను వీక్షించండి"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleCopy(item.id, `${item.title}\n\n${item.content}`)}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors"
                      title="ప్రతి తీసుకోండి"
                    >
                      {copiedId === item.id ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => downloadAsTxt(item)}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors"
                      title="TXT రూపంలో దిగుమతి"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <Button
                    onClick={() => onToggleSave(item.id)}
                    variant="ghost"
                    size="sm"
                    className="text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 text-xs"
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    తొలగించండి
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}

      {/* Full Preview Modal */}
      <Modal
        isOpen={!!activeItem}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title || 'భద్రపరిచిన రచన'}
        subtitle={`విభాగం: ${activeItem?.category}`}
        maxWidth="lg"
      >
        {activeItem && (
          <div className="space-y-4">
            <div className="p-4 bg-[#09090B] border border-[#27272A] rounded-xl">
              <MarkdownViewer content={activeItem.content} />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                onClick={() => downloadAsPdf(activeItem)}
                variant="outline"
                size="sm"
              >
                PDF రూపంలో దిగుమతి
              </Button>
              <Button
                onClick={() => handleCopy(activeItem.id, activeItem.content)}
                variant="gradient"
                size="sm"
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
