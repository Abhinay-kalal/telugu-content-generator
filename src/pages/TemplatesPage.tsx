import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Sparkles, 
  Star, 
  Clock, 
  ArrowRight, 
  Instagram, 
  Youtube, 
  Linkedin, 
  GraduationCap, 
  Building2, 
  Mic, 
  MessageSquare, 
  Mail, 
  FileText,
  Wand2
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SearchBar } from '../components/ui/SearchBar';
import { Template, Category } from '../types/copilot';
import { EmptyState } from '../components/ui/EmptyState';

interface TemplatesPageProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
  onToggleFavorite: (id: string) => void;
}

export const TemplatesPage: React.FC<TemplatesPageProps> = ({
  templates,
  onSelectTemplate,
  onToggleFavorite,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'అన్ని విభాగాలు' },
    { id: 'instagram', label: 'ఇన్‌స్టాగ్రామ్' },
    { id: 'youtube', label: 'యూట్యూబ్' },
    { id: 'linkedin', label: 'లింక్డ్‌ఇన్' },
    { id: 'teacher', label: 'బోధన' },
    { id: 'business', label: 'వ్యాపారం' },
    { id: 'festival', label: 'పండుగలు' },
    { id: 'speech', label: 'ప్రసంగాలు' },
    { id: 'blog', label: 'బ్లాగ్ వ్యాసాలు' },
    { id: 'email', label: 'ఇ-మెయిల్' },
    { id: 'whatsapp', label: 'వాట్సాప్' },
  ];

  const getCategoryIcon = (cat: Category) => {
    switch (cat) {
      case 'instagram': return <Instagram className="w-5 h-5 text-pink-400" />;
      case 'youtube': return <Youtube className="w-5 h-5 text-red-500" />;
      case 'linkedin': return <Linkedin className="w-5 h-5 text-blue-400" />;
      case 'teacher': return <GraduationCap className="w-5 h-5 text-[#A855F7]" />;
      case 'business': return <Building2 className="w-5 h-5 text-[#10B981]" />;
      case 'speech': return <Mic className="w-5 h-5 text-purple-400" />;
      case 'whatsapp': return <MessageSquare className="w-5 h-5 text-emerald-400" />;
      case 'email': return <Mail className="w-5 h-5 text-indigo-400" />;
      case 'blog': return <FileText className="w-5 h-5 text-cyan-400" />;
      default: return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  const filteredTemplates = templates.filter((tpl) => {
    const matchesCat = selectedCategory === 'all' || tpl.category === selectedCategory;
    const matchesSearch = 
      tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27272A] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-xs font-semibold text-[#A855F7] mb-2">
            <Wand2 className="w-3.5 h-3.5" />
            <span>10+ ప్రామాణిక కృత్రిమ మేధ సాధనాలు</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            రచనా మూసల నిధి (Templates Library)
          </h1>
          <p className="text-sm text-[#9CA3AF]">
            తెలుగు రచనల రూపకల్పనకు మీ అవసరానికి తగిన మూసను ఎంచుకోండి
          </p>
        </div>

        <div className="w-full md:w-72">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="రచనా మూసలను వెతకండి..."
          />
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar select-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-primary'
                : 'bg-[#111827] border border-[#27272A] text-[#9CA3AF] hover:text-white hover:border-[#3F3F46]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Responsive Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <EmptyState
          type="templates"
          onAction={() => {
            setSelectedCategory('all');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTemplates.map((tpl) => (
            <motion.div
              key={tpl.id}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl bg-[#111827] border border-[#27272A] hover:border-[#7C3AED]/50 p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-glow-primary overflow-hidden"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#09090B] border border-[#27272A] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getCategoryIcon(tpl.category)}
                  </div>

                  <button
                    onClick={() => onToggleFavorite(tpl.id)}
                    className={`p-2 rounded-xl border transition-colors ${
                      tpl.isFavorite
                        ? 'bg-amber-400/15 text-amber-400 border-amber-400/30'
                        : 'bg-[#09090B] text-[#6B7280] border-[#27272A] hover:text-white'
                    }`}
                    title={tpl.isFavorite ? 'ముఖ్య జాబితా నుండి తొలగించండి' : 'ముఖ్య జాబితాలో చేర్చండి'}
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="purple">{tpl.category}</Badge>
                  <span className="text-[11px] text-[#6B7280] flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {tpl.estimatedTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-[#A855F7] transition-colors">
                  {tpl.title}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed mb-6">
                  {tpl.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#27272A]/50 flex items-center justify-between gap-3">
                <span className="text-[11px] text-[#6B7280]">ప్రసార వేదిక: {tpl.defaultPlatform}</span>
                <Button
                  onClick={() => onSelectTemplate(tpl)}
                  variant="gradient"
                  size="sm"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  ఉపయోగించండి
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
