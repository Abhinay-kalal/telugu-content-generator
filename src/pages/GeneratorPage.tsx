import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wand2, 
  Copy, 
  Bookmark, 
  Download, 
  Share2, 
  RotateCcw, 
  Check, 
  Sparkles, 
  FileText, 
  Image as ImageIcon, 
  Tag, 
  Target, 
  Globe, 
  FileType
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Dropdown } from '../components/ui/Dropdown';
import { Badge } from '../components/ui/Badge';
import { MarkdownViewer } from '../components/ui/MarkdownViewer';
import { LoadingRobot } from '../components/ui/LoadingRobot';
import { AIIllustration } from '../components/ui/AIIllustration';

import { 
  Template, 
  GeneratedOutput, 
  Category, 
  Language, 
  Tone, 
  LengthOption, 
  EmojiLevelOption 
} from '../types/copilot';
import { generateCopilotContent } from '../services/aiEngine';
import { copyToClipboard, downloadAsTxt, downloadAsPdf, shareContent } from '../services/exportService';

interface GeneratorPageProps {
  templates: Template[];
  selectedTemplate: Template | null;
  onAddOutput: (output: GeneratedOutput, autoSave?: boolean) => void;
  onToggleSave: (id: string) => void;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const GeneratorPage: React.FC<GeneratorPageProps> = ({
  templates,
  selectedTemplate,
  onAddOutput,
  onToggleSave,
  showToast,
}) => {
  // Form State
  const [templateId, setTemplateId] = useState<string>(selectedTemplate?.id || templates[0]?.id || 'tpl-1');
  const [category, setCategory] = useState<Category>(selectedTemplate?.category || 'instagram');
  const [platform, setPlatform] = useState<string>(selectedTemplate?.defaultPlatform || 'ఇన్‌స్టాగ్రామ్');
  const [language, setLanguage] = useState<Language>('telugu');
  const [tone, setTone] = useState<Tone>('enthusiastic');
  const [length, setLength] = useState<LengthOption>('medium');
  const [emojiLevel, setEmojiLevel] = useState<EmojiLevelOption>('moderate');
  const [targetAudience, setTargetAudience] = useState<string>('తెలుగు సామాజిక మాధ్యమ పాఠకులు మరియు యువత');
  const [businessName, setBusinessName] = useState<string>('');
  const [location, setLocation] = useState<string>('హైదరాబాద్, తెలంగాణ');
  const [keywords, setKeywords] = useState<string>('తెలుగు, ప్రాచుర్యం, సాంకేతికత, జీవనశైలి');
  const [description, setDescription] = useState<string>(
    'నూతన సంవత్సర మరియు పండుగ ఆఫర్ల ప్రత్యేక ప్రచార పోస్ట్'
  );

  // Generation & Output State
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamStatusText, setStreamStatusText] = useState('');
  const [output, setOutput] = useState<GeneratedOutput | null>(null);

  // Section copy tracker states
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Sync selected template from parent
  useEffect(() => {
    if (selectedTemplate) {
      setTemplateId(selectedTemplate.id);
      setCategory(selectedTemplate.category);
      setPlatform(selectedTemplate.defaultPlatform);
    }
  }, [selectedTemplate]);

  // Handle Template change
  const handleTemplateChange = (tplId: string) => {
    setTemplateId(tplId);
    const found = templates.find((t) => t.id === tplId);
    if (found) {
      setCategory(found.category);
      setPlatform(found.defaultPlatform);
    }
  };

  // Generate Action Handler
  const handleGenerate = async () => {
    if (!description.trim()) {
      showToast('వివరణ అవసరం', 'దయచేసి విషయ వివరిణి లేదా ప్రాంప్ట్ వివరాలను నమోదు చేయండి.', 'error');
      return;
    }

    setIsGenerating(true);
    setStreamStatusText('రచనా ప్రక్రియ ప్రారంభమైంది... ప్రాంప్ట్ వివరాలు విశ్లేషించబడుతున్నాయి...');

    try {
      const result = await generateCopilotContent(
        {
          templateId,
          category,
          platform,
          language,
          tone,
          length,
          emojiLevel,
          targetAudience,
          businessName,
          location,
          keywords,
          description,
        },
        (statusText) => setStreamStatusText(statusText)
      );

      setOutput(result);
      onAddOutput(result);
      showToast('రచన సిద్ధమైంది! ✨', 'మీ తెలుగు కృత్రిమ మేధ రచన విజయవంతంగా రూపొందించబడింది.', 'success');
    } catch (err) {
      console.error(err);
      showToast('అంతరాయం ఏర్పడింది', 'రచనా ప్రక్రియలో సాంకేతిక లోపం సంభవించింది.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  // Section copy helper
  const handleSectionCopy = async (sectionName: string, text: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedSection(sectionName);
      showToast('కాపీ చేయబడింది', `${sectionName} క్లిప్‌బోర్డ్‌కి కాపీ చేయబడింది!`, 'success');
      setTimeout(() => setCopiedSection(null), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
      {/* LEFT PANEL - Form Inputs (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <Card variant="glass" className="p-6 border-[#27272A] shadow-2xl relative">
          <div className="flex items-center justify-between pb-4 border-b border-[#27272A]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/30 flex items-center justify-center text-[#A855F7]">
                <Wand2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">కృత్రిమ మేధ విషయాంశ రచయిత</h2>
                <p className="text-[11px] text-[#9CA3AF]">మీకు కావలసిన ఎంపికలను నిష్కర్షించండి</p>
              </div>
            </div>
            <Badge variant="purple">న్యూరల్ ప్రాసెస్ v2.4</Badge>
          </div>

          <div className="space-y-4 mt-5">
            {/* Template Selector */}
            <Dropdown
              label="రచనా మూసను ఎంచుకోండి *"
              value={templateId}
              onChange={handleTemplateChange}
              disabled={isGenerating}
              options={templates.map((t) => ({
                value: t.id,
                label: `${t.title} (${t.category})`,
              }))}
            />

            {/* Platform & Language row */}
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="ప్రసార వేదిక (ప్లాట్‌ఫామ్)"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                disabled={isGenerating}
                placeholder="ఇన్‌స్టాగ్రామ్, యూట్యూబ్..."
              />

              <Dropdown
                label="రచనా భాష"
                value={language}
                onChange={(val) => setLanguage(val as Language)}
                disabled={isGenerating}
                options={[
                  { value: 'telugu', label: 'తెలుగు (Telugu Script)' },
                  { value: 'tanglish', label: 'Tanglish (ఇంగ్లీష్ లిపిలో)' },
                  { value: 'english', label: 'English (ఇంగ్లీష్)' },
                ]}
              />
            </div>

            {/* Tone & Length row */}
            <div className="grid grid-cols-2 gap-3">
              <Dropdown
                label="రచనా శైలి (Tone)"
                value={tone}
                onChange={(val) => setTone(val as Tone)}
                disabled={isGenerating}
                options={[
                  { value: 'enthusiastic', label: '🔥 స్ఫూర్తిదాయకంగా' },
                  { value: 'professional', label: '💼 ప్రామాణికంగా (గౌరవప్రదంగా)' },
                  { value: 'friendly', label: '😊 ఆత్మీయంగా (సన్నిహితంగా)' },
                  { value: 'persuasive', label: '🎯 ప్రేరణాత్మకంగా' },
                  { value: 'witty', label: '😄 మనోరంజకంగా' },
                  { value: 'educational', label: '📚 బోధనాత్మకంగా' },
                ]}
              />

              <Dropdown
                label="వ్యాస పరిమాణం (పొడవు)"
                value={length}
                onChange={(val) => setLength(val as LengthOption)}
                disabled={isGenerating}
                options={[
                  { value: 'short', label: '⚡ సంక్షిప్తంగా (~50 పదాలు)' },
                  { value: 'medium', label: '📄 సాధారణంగా (~150 పదాలు)' },
                  { value: 'detailed', label: '📖 విస్తారంగా (~300 పదాలు)' },
                ]}
              />
            </div>

            {/* Emoji Level & Audience */}
            <div className="grid grid-cols-2 gap-3">
              <Dropdown
                label="భావోద్వేగ సంకేతాలు (ఎమోజీలు)"
                value={emojiLevel}
                onChange={(val) => setEmojiLevel(val as EmojiLevelOption)}
                disabled={isGenerating}
                options={[
                  { value: 'none', label: '🚫 రహితంగా (వద్దు)' },
                  { value: 'low', label: '✨ పరిమితంగా' },
                  { value: 'moderate', label: '🚀 సమతుల్యంగా' },
                  { value: 'high', label: '🔥 సమృద్ధిగా' },
                ]}
              />

              <Input
                label="లక్ష్య పాఠకులు / శ్రోతలు"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                disabled={isGenerating}
                placeholder="యువత, వినియోగదారులు..."
              />
            </div>

            {/* Business / Location */}
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="సంస్థ / వ్యాపార నామం"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                disabled={isGenerating}
                placeholder="వ్యాపార లేదా సంస్థ పేరు"
              />

              <Input
                label="ప్రాంతం / నగరం"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={isGenerating}
                placeholder="హైదరాబాద్, విజయవాడ..."
              />
            </div>

            {/* Keywords */}
            <Input
              label="ప్రధాన కీవర్డ్లు"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              disabled={isGenerating}
              placeholder="కామాలతో వేరు చేసిన కీవర్డ్లు"
            />

            {/* Prompt Description Textarea */}
            <Textarea
              label="రచనా వివరిణి / ప్రాంప్ట్ వివరాలు *"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isGenerating}
              placeholder="వివరాలను నమోదు చేయండి: ఏ అంశంపై రచన రూపొందించాలి?"
            />

            {/* Large Purple Gradient Animated Generate Button */}
            <Button
              onClick={handleGenerate}
              isLoading={isGenerating}
              disabled={isGenerating}
              variant="gradient"
              size="lg"
              className="w-full mt-2 text-base font-bold shadow-glow-primary py-4"
              leftIcon={<Sparkles className="w-5 h-5 animate-pulse" />}
            >
              {isGenerating ? 'రచన రూపొందుతోంది...' : '🪄 విషయాంశాన్ని రూపొందించండి'}
            </Button>
          </div>
        </Card>
      </div>

      {/* RIGHT PANEL - Output Viewer & Section Breakdown (7 cols) */}
      <div className="lg:col-span-7">
        <Card variant="glass" className="p-6 border-[#27272A] shadow-2xl min-h-[600px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto"
              >
                <LoadingRobot progressText={streamStatusText} />
              </motion.div>
            ) : !output ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="my-auto"
              >
                <AIIllustration />
              </motion.div>
            ) : (
              <motion.div
                key="output"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Top Action Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#27272A]">
                  <div className="flex items-center gap-2">
                    <Badge variant="purple">{output.category.toUpperCase()}</Badge>
                    <Badge variant="emerald">{output.platform}</Badge>
                    <Badge variant="amber">{output.language.toUpperCase()}</Badge>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Copy All */}
                    <Button
                      onClick={() => handleSectionCopy('సంపూర్ణ రచన', `${output.title}\n\n${output.content}\n\n${output.hashtags.join(' ')}`)}
                      variant="ghost"
                      size="sm"
                      leftIcon={copiedSection === 'సంపూర్ణ రచన' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                    >
                      {copiedSection === 'సంపూర్ణ రచన' ? 'కాపీ చేయబడింది' : 'సంపూర్ణంగా కాపీ చేయండి'}
                    </Button>

                    {/* Toggle Save */}
                    <Button
                      onClick={() => onToggleSave(output.id)}
                      variant={output.isSaved ? 'accent' : 'outline'}
                      size="sm"
                      leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                    >
                      {output.isSaved ? 'భద్రపరచబడింది' : 'భద్రపరచండి'}
                    </Button>

                    {/* Download TXT */}
                    <Button
                      onClick={() => downloadAsTxt(output)}
                      variant="outline"
                      size="sm"
                      leftIcon={<FileType className="w-3.5 h-3.5" />}
                    >
                      TXT
                    </Button>

                    {/* Download PDF */}
                    <Button
                      onClick={() => downloadAsPdf(output)}
                      variant="outline"
                      size="sm"
                      leftIcon={<Download className="w-3.5 h-3.5 text-rose-400" />}
                    >
                      PDF
                    </Button>

                    {/* Share */}
                    <Button
                      onClick={() => shareContent(output)}
                      variant="ghost"
                      size="sm"
                      leftIcon={<Share2 className="w-3.5 h-3.5" />}
                    >
                      పంచుకోండి
                    </Button>

                    {/* Regenerate */}
                    <Button
                      onClick={handleGenerate}
                      variant="ghost"
                      size="sm"
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                    >
                      పునరుత్పత్తి చేయండి
                    </Button>
                  </div>
                </div>

                {/* Section 1: Title Header */}
                <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#9CA3AF] font-bold">శీర్షిక (Title)</span>
                    <h2 className="text-base font-bold text-white mt-0.5">{output.title}</h2>
                  </div>
                  <button
                    onClick={() => handleSectionCopy('శీర్షిక', output.title)}
                    className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors shrink-0"
                    title="శీర్షికను కాపీ చేయండి"
                  >
                    {copiedSection === 'శీర్షిక' ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Section 2: Main Generated Content Markdown */}
                <div className="p-5 rounded-2xl bg-[#09090B] border border-[#27272A] relative">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#27272A]/50">
                    <span className="text-xs font-bold text-[#A855F7] flex items-center gap-1.5">
                      <FileText className="w-4 h-4" /> రూపొందించిన ప్రధాన రచన
                    </span>
                    <button
                      onClick={() => handleSectionCopy('రచన', output.content)}
                      className="text-xs text-[#9CA3AF] hover:text-white flex items-center gap-1 bg-[#111827] px-2.5 py-1 rounded-lg border border-[#27272A]"
                    >
                      {copiedSection === 'రచన' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSection === 'రచన' ? 'కాపీ చేయబడింది' : 'రచనను కాపీ చేయండి'}</span>
                    </button>
                  </div>

                  <MarkdownViewer content={output.content} />
                </div>

                {/* Section 3: Call to Action */}
                {output.callToAction && (
                  <div className="p-4 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/30 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#A855F7] font-bold flex items-center gap-1">
                        <Target className="w-3 h-3" /> చర్య ప్రతిస్పందన (కాల్ టు యాక్షన్)
                      </span>
                      <p className="text-xs font-semibold text-white mt-1">{output.callToAction}</p>
                    </div>
                    <button
                      onClick={() => handleSectionCopy('చర్య ప్రతిస్పందన', output.callToAction)}
                      className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] shrink-0"
                    >
                      {copiedSection === 'చర్య ప్రతిస్పందన' ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                )}

                {/* Section 4: Hashtags & SEO Keywords Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Hashtags */}
                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-[#10B981] font-bold flex items-center gap-1">
                        <Tag className="w-3 h-3" /> ప్రాచుర్యం పొందిన హ్యాష్‌ట్యాగ్‌లు
                      </span>
                      <button
                        onClick={() => handleSectionCopy('హ్యాష్‌ట్యాగ్‌లు', output.hashtags.join(' '))}
                        className="text-[10px] text-[#9CA3AF] hover:text-white"
                      >
                        {copiedSection === 'హ్యాష్‌ట్యాగ్‌లు' ? 'కాపీ చేయబడింది' : 'కాపీ'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {output.hashtags.map((tag, idx) => (
                        <span key={idx} className="text-xs font-medium text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-md border border-[#10B981]/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* SEO Keywords */}
                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> సెర్చ్ ఇంజిన్ (SEO) కీవర్డ్లు
                      </span>
                      <button
                        onClick={() => handleSectionCopy('SEO కీవర్డ్లు', output.seoKeywords.join(', '))}
                        className="text-[10px] text-[#9CA3AF] hover:text-white"
                      >
                        {copiedSection === 'SEO కీవర్డ్లు' ? 'కాపీ చేయబడింది' : 'కాపీ'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {output.seoKeywords.map((kw, idx) => (
                        <span key={idx} className="text-xs font-medium text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 5: Suggested Image Prompt */}
                {output.imagePrompt && (
                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-blue-400 font-bold flex items-center gap-1">
                        <ImageIcon className="w-3 h-3" /> కృత్రిమ మేధ చిత్రీకరణ వివరిణి (Image Prompt)
                      </span>
                      <button
                        onClick={() => handleSectionCopy('ఇమేజ్ ప్రాంప్ట్', output.imagePrompt)}
                        className="text-[10px] text-[#9CA3AF] hover:text-white flex items-center gap-1"
                      >
                        {copiedSection === 'ఇమేజ్ ప్రాంప్ట్' ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedSection === 'ఇమేజ్ ప్రాంప్ట్' ? 'కాపీ చేయబడింది' : 'ప్రాంప్ట్ కాపీ'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-[#9CA3AF] font-mono bg-[#111827] p-2.5 rounded-lg border border-[#27272A] leading-relaxed">
                      {output.imagePrompt}
                    </p>
                  </div>
                )}

                {/* Section 6: Translation Summary */}
                {output.translation && (
                  <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-[#A855F7] font-bold flex items-center gap-1">
                        <Globe className="w-3 h-3" /> ఆంగ్ల సారాంశం / అనువాదం
                      </span>
                      <button
                        onClick={() => handleSectionCopy('అనువాదం', output.translation || '')}
                        className="text-[10px] text-[#9CA3AF] hover:text-white"
                      >
                        {copiedSection === 'అనువాదం' ? 'కాపీ చేయబడింది' : 'కాపీ'}
                      </button>
                    </div>
                    <p className="text-xs text-[#D1D5DB] italic leading-relaxed">
                      "{output.translation}"
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
};
