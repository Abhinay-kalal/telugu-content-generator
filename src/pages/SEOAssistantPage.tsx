import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  Copy, 
  Check, 
  Globe, 
  Tag, 
  Youtube, 
  FileText 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Dropdown } from '../components/ui/Dropdown';
import { LoadingRobot } from '../components/ui/LoadingRobot';
import { Language, SEOAssistantOutput } from '../types/copilot';
import { generateSEOContent } from '../services/aiEngine';
import { copyToClipboard } from '../services/exportService';

interface SEOAssistantPageProps {
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const SEOAssistantPage: React.FC<SEOAssistantPageProps> = ({ showToast }) => {
  const [topic, setTopic] = useState('కృత్రిమ మేధ (AI) పరిజ్ఞానం - 2026 సమగ్ర మార్గదర్శిని');
  const [platform, setPlatform] = useState('గూగుల్ సెర్చ్ యంత్రం / యూట్యూబ్');
  const [language, setLanguage] = useState<Language>('telugu');

  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<SEOAssistantOutput | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      showToast('ముఖ్యాంశం అవసరం', 'దయచేసి SEO విషయాంశం లేదా ప్రధాన కీవర్డ్‌ను నమోదు చేయండి.', 'error');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateSEOContent({ topic, platform, language });
      setOutput(res);
      showToast('SEO ప్యాకేజీ సిద్ధమైంది! 🔍', 'మెటా శీర్షికలు, కీవర్డ్లు & యూట్యూబ్ ట్యాగ్‌లు రూపొందించబడ్డాయి.', 'success');
    } catch (e) {
      console.error(e);
      showToast('అంతరాయం ఏర్పడింది', 'SEO వివరాలను రూపొందించడంలో సాంకేతిక అంతరాయం సంభవించింది.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (section: string, text: string) => {
    await copyToClipboard(text);
    setCopiedSection(section);
    showToast('కాపీ చేయబడింది', `${section} క్లిప్‌బోర్డ్‌కి కాపీ చేయబడింది!`, 'success');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#111827] via-[#1F2937] to-[#111827] border border-[#27272A] p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-xs font-semibold text-[#10B981] mb-2">
          <Search className="w-3.5 h-3.5" />
          <span>సెర్చ్ ఇంజిన్ (SEO) ఆప్టిమైజేషన్ వ్యవస్థ</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">SEO సహాయకి 🔍</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">
          అంతర్జాల శోధన యంత్రాలలో ప్రథమ ప్రాధాన్యత పొందేందుకు శీర్షికలు, వివరణలు, URL చిరునామాలు మరియు కీవర్డ్లను రూపొందించుకోండి
        </p>
      </div>

      {/* Input */}
      <Card variant="glass" className="p-6">
        <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A]">శోధన యంత్ర (SEO) వివరాలను నమోదు చేయండి</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="విషయాంశం / ప్రధాన కీవర్డ్ *"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isGenerating}
            placeholder="విషయాంశం..."
          />
          <Input
            label="లక్ష్య ప్రసార యంత్రం (ప్లాట్‌ఫామ్)"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            disabled={isGenerating}
            placeholder="గూగుల్ సెర్చ్, యూట్యూబ్..."
          />
          <Dropdown
            label="భాష"
            value={language}
            onChange={(v) => setLanguage(v as Language)}
            disabled={isGenerating}
            options={[
              { value: 'telugu', label: 'తెలుగు' },
              { value: 'english', label: 'English' },
            ]}
          />
        </div>

        <Button
          onClick={handleGenerate}
          isLoading={isGenerating}
          disabled={isGenerating}
          variant="gradient"
          size="lg"
          className="w-full mt-5 text-base font-bold"
          leftIcon={<Sparkles className="w-5 h-5" />}
        >
          {isGenerating ? 'కీవర్డ్ల విశ్లేషణ జరుగుతోంది...' : '🔍 సమగ్ర SEO ఆప్టిమైజేషన్ ప్యాకేజీని రూపొందించండి'}
        </Button>
      </Card>

      {/* Output */}
      {isGenerating ? (
        <Card variant="glass" className="p-12">
          <LoadingRobot progressText="SEO కీవర్డ్లు మరియు శోధన ట్యాగ్‌లు విశ్లేషించబడుతున్నాయి... మెటా వివరణలు & చిరునామాలు సిద్ధమవుతున్నాయి..." />
        </Card>
      ) : output ? (
        <div className="space-y-5">
          {/* SEO Title */}
          <Card variant="default">
            <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
              <span className="text-xs font-bold text-[#A855F7] flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> SEO ప్రచురణ శీర్షిక
              </span>
              <button onClick={() => handleCopy('SEO శీర్షిక', output.seoTitle)} className="text-xs text-[#9CA3AF] hover:text-white">
                {copiedSection === 'SEO శీర్షిక' ? 'కాపీ చేయబడింది' : 'కాపీ'}
              </button>
            </div>
            <p className="mt-3 text-sm font-bold text-white bg-[#09090B] p-3 rounded-xl border border-[#27272A]">
              {output.seoTitle}
            </p>
          </Card>

          {/* Meta Description & URL Slug */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="default">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Globe className="w-4 h-4" /> మెటా పరిచయ వివరిణి
                </span>
                <button onClick={() => handleCopy('మెటా వివరిణి', output.metaDescription)} className="text-xs text-[#9CA3AF] hover:text-white">
                  కాపీ
                </button>
              </div>
              <p className="mt-3 text-xs text-[#9CA3AF] leading-relaxed bg-[#09090B] p-3 rounded-xl border border-[#27272A]">
                {output.metaDescription}
              </p>
            </Card>

            <Card variant="default">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                  <Tag className="w-4 h-4" /> సులభ URL చిరునామా
                </span>
                <button onClick={() => handleCopy('URL చిరునామా', output.slug)} className="text-xs text-[#9CA3AF] hover:text-white">
                  కాపీ
                </button>
              </div>
              <p className="mt-3 text-xs font-mono text-[#A855F7] bg-[#09090B] p-3 rounded-xl border border-[#27272A]">
                https://yoursite.com/blog/{output.slug}
              </p>
            </Card>
          </div>

          {/* Focus Keywords & YouTube Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="default">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> ప్రధాన శోధన కీవర్డ్లు ({output.focusKeywords.length})
                </span>
                <button onClick={() => handleCopy('ప్రధాన కీవర్డ్లు', output.focusKeywords.join(', '))} className="text-xs text-[#9CA3AF] hover:text-white">
                  కాపీ
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {output.focusKeywords.map((kw, idx) => (
                  <span key={idx} className="text-xs text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20">
                    {kw}
                  </span>
                ))}
              </div>
            </Card>

            <Card variant="default">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-red-500 flex items-center gap-1.5">
                  <Youtube className="w-4 h-4" /> యూట్యూబ్ వీడియో ట్యాగ్‌లు
                </span>
                <button onClick={() => handleCopy('యూట్యూబ్ ట్యాగ్‌లు', output.youtubeTags.join(', '))} className="text-xs text-[#9CA3AF] hover:text-white">
                  కాపీ
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {output.youtubeTags.map((tag, idx) => (
                  <span key={idx} className="text-xs text-red-400 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/20">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      ) : null}
    </div>
  );
};
