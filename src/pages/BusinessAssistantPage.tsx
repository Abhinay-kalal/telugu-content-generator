import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Instagram, 
  Facebook, 
  MessageSquare, 
  Copy, 
  Check, 
  Image as ImageIcon, 
  Target 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Dropdown } from '../components/ui/Dropdown';
import { LoadingRobot } from '../components/ui/LoadingRobot';
import { Language, BusinessAssistantOutput } from '../types/copilot';
import { generateBusinessContent } from '../services/aiEngine';
import { copyToClipboard } from '../services/exportService';

interface BusinessAssistantPageProps {
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const BusinessAssistantPage: React.FC<BusinessAssistantPageProps> = ({ showToast }) => {
  const [businessName, setBusinessName] = useState('తెలుగు వ్యాపార సమూహం');
  const [category, setCategory] = useState('డిజిటల్ ప్రచారం మరియు సాంకేతిక సేవలు');
  const [offer, setOffer] = useState('20% ప్రత్యేక రాయితీ మరియు ఉచిత మార్గదర్శకత్వం');
  const [location, setLocation] = useState('హైదరాబాద్ మరియు విజయవాడ');
  const [targetAudience, setTargetAudience] = useState('స్థానిక వ్యాపార సంస్థలు మరియు వాణిజ్య వ్యాపారులు');
  const [platform, setPlatform] = useState('ఇన్‌స్టాగ్రామ్, ఫేస్‌బుక్, వాట్సాప్');
  const [language, setLanguage] = useState<Language>('telugu');

  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<BusinessAssistantOutput | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!businessName.trim()) {
      showToast('సంస్థ పేరు అవసరం', 'దయచేసి మీ సంస్థ లేదా వ్యాపార నామాన్ని నమోదు చేయండి.', 'error');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateBusinessContent({
        businessName,
        category,
        offer,
        location,
        targetAudience,
        platform,
        language,
      });
      setOutput(res);
      showToast('వ్యాపార ప్రకటనల కిట్ సిద్ధమైంది! 🚀', 'ప్రకటనలు, శీర్షికలు మరియు వాట్సాప్ సందేశాలు విజయవంతంగా రూపొందించబడ్డాయి.', 'success');
    } catch (e) {
      console.error(e);
      showToast('అంతరాయం ఏర్పడింది', 'ప్రకటనల కంటెంట్ రూపొందించడంలో సాంకేతిక లోపం సంభవించింది.', 'error');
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
          <Building2 className="w-3.5 h-3.5" />
          <span>వాణిజ్య ప్రకటనల సహాయ వ్యవస్థ</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">వ్యాపార సహాయకి 💼</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">
          ఒకేసారి సామాజిక మాధ్యమాలు, వాట్సాప్ మరియు ప్రచార పత్రాల కోసం ప్రామాణిక వర్తమానాలు, ప్రకటనలను రూపొందించుకోండి
        </p>
      </div>

      {/* Inputs Form */}
      <Card variant="glass" className="p-6">
        <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A]">మీ వ్యాపార వివరాలను నమోదు చేయండి</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="సంస్థ / వ్యాపార నామం *"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            disabled={isGenerating}
            placeholder="సంస్థ లేదా షాప్ పేరు"
          />
          <Input
            label="వ్యాపార రంగం (వర్గం)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isGenerating}
            placeholder="వస్త్రాలు, ఆహార ఉత్పత్తులు, సాంకేతికత..."
          />
          <Input
            label="ప్రత్యేక రాయితీ / ఆఫర్ వివరాలు"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            disabled={isGenerating}
            placeholder="20% రాయితీ, ఉచిత పరిచేవా..."
          />
          <Input
            label="వ్యాపార ప్రాంతం / నగరం"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={isGenerating}
            placeholder="హైదరాబాద్, విశాఖపట్నం..."
          />
          <Input
            label="లక్ష్య వినియోగదారులు"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            disabled={isGenerating}
            placeholder="విద్యార్థులు, గృహిణులు, వ్యాపారులు..."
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
          {isGenerating ? 'ప్రకటనల సామాగ్రి సిద్ధమవుతోంది...' : '🚀 మల్టీ-ఛానల్ ప్రకటనల కిట్‌ను రూపొందించండి'}
        </Button>
      </Card>

      {/* Output Sections */}
      {isGenerating ? (
        <Card variant="glass" className="p-12">
          <LoadingRobot progressText="వాణిజ్య ప్రకటన రచన సిద్ధమవుతోంది... ప్రచార సందేశాలు మరియు ప్రకటనలు రూపొందుతున్నాయి..." />
        </Card>
      ) : output ? (
        <div className="space-y-6">
          {/* Main Ad Banner Copy */}
          <Card variant="default">
            <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
              <span className="text-xs font-bold text-[#10B981] flex items-center gap-1.5">
                <Building2 className="w-4 h-4" /> ప్రధాన వాణిజ్య ప్రకటన
              </span>
              <Button
                onClick={() => handleCopy('ప్రధాన ప్రకటన', output.advertisement)}
                variant="ghost"
                size="sm"
                leftIcon={copiedSection === 'ప్రధాన ప్రకటన' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
              >
                {copiedSection === 'ప్రధాన ప్రకటన' ? 'కాపీ చేయబడింది' : 'ప్రకటనను కాపీ చేయండి'}
              </Button>
            </div>
            <p className="mt-4 text-xs text-[#E5E7EB] font-sans whitespace-pre-line leading-relaxed bg-[#09090B] p-4 rounded-xl border border-[#27272A]">
              {output.advertisement}
            </p>
          </Card>

          {/* Social Media Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Card variant="default" className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-pink-400 flex items-center gap-1.5">
                  <Instagram className="w-4 h-4" /> ఇన్‌స్టాగ్రామ్ శీర్షిక రచన
                </span>
                <button
                  onClick={() => handleCopy('ఇన్‌స్టాగ్రామ్ శీర్షిక', output.instagramCaption)}
                  className="text-xs text-[#9CA3AF] hover:text-white"
                >
                  కాపీ
                </button>
              </div>
              <p className="text-xs text-[#9CA3AF] whitespace-pre-line leading-relaxed bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                {output.instagramCaption}
              </p>
            </Card>

            <Card variant="default" className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                  <Facebook className="w-4 h-4" /> ఫేస్‌బుక్ ప్రచార వర్తమానం
                </span>
                <button
                  onClick={() => handleCopy('ఫేస్‌బుక్ వర్తమానం', output.facebookPost)}
                  className="text-xs text-[#9CA3AF] hover:text-white"
                >
                  కాపీ
                </button>
              </div>
              <p className="text-xs text-[#9CA3AF] whitespace-pre-line leading-relaxed bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                {output.facebookPost}
              </p>
            </Card>

            <Card variant="default" className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#27272A]">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" /> వాట్సాప్ సమాచార సందేశం
                </span>
                <button
                  onClick={() => handleCopy('వాట్సాప్ సందేశం', output.whatsappPromotion)}
                  className="text-xs text-[#9CA3AF] hover:text-white"
                >
                  కాపీ
                </button>
              </div>
              <p className="text-xs text-[#9CA3AF] whitespace-pre-line leading-relaxed bg-[#09090B] p-3 rounded-lg border border-[#27272A]">
                {output.whatsappPromotion}
              </p>
            </Card>
          </div>

          {/* CTA & Image Prompt */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="default">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5 mb-2">
                <Target className="w-4 h-4" /> వినియోగదారు చర్య ప్రతిస్పందన
              </span>
              <p className="text-xs text-white font-semibold bg-[#7C3AED]/15 p-3 rounded-xl border border-[#7C3AED]/30">
                {output.cta}
              </p>
            </Card>

            <Card variant="default">
              <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5 mb-2">
                <ImageIcon className="w-4 h-4" /> కృత్రిమ మేధ ప్రకటన చిత్ర ప్రాంప్ట్
              </span>
              <p className="text-xs font-mono text-[#9CA3AF] bg-[#09090B] p-3 rounded-xl border border-[#27272A]">
                {output.imagePrompt}
              </p>
            </Card>
          </div>
        </div>
      ) : null}
    </div>
  );
};
