import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Sparkles, 
  HelpCircle, 
  FileText, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  Check,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Dropdown } from '../components/ui/Dropdown';
import { MarkdownViewer } from '../components/ui/MarkdownViewer';
import { LoadingRobot } from '../components/ui/LoadingRobot';
import { Language, TeacherAssistantOutput } from '../types/copilot';
import { generateTeacherContent } from '../services/aiEngine';
import { copyToClipboard } from '../services/exportService';

interface TeacherAssistantPageProps {
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const TeacherAssistantPage: React.FC<TeacherAssistantPageProps> = ({ showToast }) => {
  const [subject, setSubject] = useState('సైన్స్ / Physics');
  const [topic, setTopic] = useState('ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (AI అంటే ఏమిటి?)');
  const [gradeClass, setGradeClass] = useState('9వ / 10వ తరగతి');
  const [language, setLanguage] = useState<Language>('telugu');

  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<TeacherAssistantOutput | null>(null);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    explanation: true,
    examples: true,
    summary: true,
    quiz: true,
    homework: true,
    questions: true,
  });

  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      showToast('ముఖ్యాంశం అవసరం', 'దయచేసి పాఠ్యాంశ విషయాన్ని నమోదు చేయండి.', 'error');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await generateTeacherContent({ subject, topic, gradeClass, language });
      setOutput(res);
      showToast('బోధనా సామాగ్రి సిద్ధమైంది! 🎓', 'పాఠ్యాంశ వివరణ, మదింపు ప్రశ్నావళి మరియు అధ్యయన పత్రాలు సిద్ధమయ్యాయి.', 'success');
    } catch (e) {
      console.error(e);
      showToast('అంతరాయం ఏర్పడింది', 'పాఠ్యాంశ రచనను రూపొందించడంలో సాంకేతిక అంతరాయం సంభవించింది.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (sectionName: string, text: string) => {
    await copyToClipboard(text);
    setCopiedSection(sectionName);
    showToast('కాపీ చేయబడింది', `${sectionName} క్లిప్‌బోర్డ్‌కి కాపీ చేయబడింది!`, 'success');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#111827] via-[#1F2937] to-[#111827] border border-[#27272A] p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A855F7]/20 border border-[#A855F7]/40 text-xs font-semibold text-[#A855F7] mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>విద్యా విషయక కృత్రిమ మేధ సహాయకి</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">బోధనా సహాయకి 🎓</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">
          ఏకైక క్లిక్‌తో సమగ్ర పాఠ్యాంశ వివరణ, నిత్యజీవిత అనువర్తనాలు, సారాంశం, ప్రశ్నావళి మరియు అధ్యయన పత్రాలు రూపొందించుకోండి
        </p>
      </div>

      {/* Input Parameters Panel */}
      <Card variant="glass" className="p-6">
        <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A]">పాఠ్యాంశ వివరాలను నమోదు చేయండి</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            label="పాఠ్యాంశ విభాగం (సబ్జెక్టు)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={isGenerating}
            placeholder="సామాన్య శాస్త్రం, గణితం, సాంఘిక శాస్త్రం..."
          />
          <Input
            label="పాఠ్యాంశ ముఖ్యాంశం (టాపిక్) *"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isGenerating}
            placeholder="పాఠ్యాంశ ముఖ్యాంశం..."
          />
          <Input
            label="తరగతి / బోధనా స్థాయి"
            value={gradeClass}
            onChange={(e) => setGradeClass(e.target.value)}
            disabled={isGenerating}
            placeholder="8వ, 9వ, 10వ తరగతి..."
          />
          <Dropdown
            label="బోధనా భాష"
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
          {isGenerating ? 'సామాగ్రి సిద్ధమవుతోంది...' : '🪄 సమగ్ర బోధనా సామాగ్రిని రూపొందించండి'}
        </Button>
      </Card>

      {/* Output Display */}
      {isGenerating ? (
        <Card variant="glass" className="p-12">
          <LoadingRobot progressText="పాఠ్యాంశ ప్రణాళిక రూపుదిద్దుకుంటోంది... పాఠ్యాంశ వివరణ, మదింపు ప్రశ్నావళి మరియు అధ్యయన పత్రాలు సిద్ధమవుతున్నాయి..." />
        </Card>
      ) : output ? (
        <div className="space-y-4">
          {/* Section 1: Explanation */}
          <Card variant="default">
            <button
              onClick={() => toggleSection('explanation')}
              className="w-full flex items-center justify-between p-2 text-left"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#A855F7]" />
                <span>1. పాఠ్యాంశ సమగ్ర వివరణ</span>
              </h3>
              <div className="flex items-center gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy('పాఠ్యాంశ వివరణ', output.explanation);
                  }}
                  variant="ghost"
                  size="sm"
                >
                  {copiedSection === 'పాఠ్యాంశ వివరణ' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                </Button>
                {openSections.explanation ? <ChevronUp className="w-5 h-5 text-[#9CA3AF]" /> : <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />}
              </div>
            </button>

            {openSections.explanation && (
              <div className="mt-4 pt-4 border-t border-[#27272A] p-3 bg-[#09090B] rounded-xl">
                <MarkdownViewer content={output.explanation} />
              </div>
            )}
          </Card>

          {/* Section 2: Real-World Examples */}
          <Card variant="default">
            <button
              onClick={() => toggleSection('examples')}
              className="w-full flex items-center justify-between p-2 text-left"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span>2. నిత్యజీవిత అనువర్తన ఉదాహరణలు ({output.examples.length} అంశాలు)</span>
              </h3>
              <div className="flex items-center gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy('ఉదాహరణలు', output.examples.join('\n'));
                  }}
                  variant="ghost"
                  size="sm"
                >
                  <Copy className="w-3.5 h-3.5" />
                </Button>
                {openSections.examples ? <ChevronUp className="w-5 h-5 text-[#9CA3AF]" /> : <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />}
              </div>
            </button>

            {openSections.examples && (
              <div className="mt-4 pt-4 border-t border-[#27272A] space-y-2">
                {output.examples.map((ex, idx) => (
                  <div key={idx} className="p-3 bg-[#09090B] border border-[#27272A] rounded-xl text-xs text-[#D1D5DB]">
                    💡 {ex}
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Section 3: Summary */}
          <Card variant="default">
            <button
              onClick={() => toggleSection('summary')}
              className="w-full flex items-center justify-between p-2 text-left"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span>3. పాఠ్యాంశ ముఖ్యాంశ సారాంశం</span>
              </h3>
              {openSections.summary ? <ChevronUp className="w-5 h-5 text-[#9CA3AF]" /> : <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />}
            </button>

            {openSections.summary && (
              <div className="mt-4 pt-4 border-t border-[#27272A] p-4 bg-[#09090B] rounded-xl text-xs text-[#D1D5DB] leading-relaxed italic">
                "{output.summary}"
              </div>
            )}
          </Card>

          {/* Section 4: Interactive Quiz */}
          <Card variant="default">
            <button
              onClick={() => toggleSection('quiz')}
              className="w-full flex items-center justify-between p-2 text-left"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-pink-400" />
                <span>4. విద్యార్థుల మదింపు ప్రశ్నావళి</span>
              </h3>
              {openSections.quiz ? <ChevronUp className="w-5 h-5 text-[#9CA3AF]" /> : <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />}
            </button>

            {openSections.quiz && (
              <div className="mt-4 pt-4 border-t border-[#27272A] space-y-4">
                {output.quiz.map((q, idx) => (
                  <div key={idx} className="p-4 bg-[#09090B] border border-[#27272A] rounded-xl space-y-2">
                    <h4 className="text-xs font-bold text-white">ప్ర{idx + 1}: {q.question}</h4>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="p-2 rounded-lg bg-[#111827] text-xs text-[#9CA3AF]">
                          {opt}
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#10B981] font-semibold pt-1">సరైన సమాధానం: {q.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Section 5 & 6: Homework & Important Questions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card variant="default">
              <h4 className="text-sm font-bold text-white mb-3">ఇంటి పని (అసైన్‌మెంట్లు)</h4>
              <ul className="space-y-2">
                {output.homework.map((hw, idx) => (
                  <li key={idx} className="text-xs text-[#9CA3AF] bg-[#09090B] p-2.5 rounded-lg border border-[#27272A] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{hw}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="default">
              <h4 className="text-sm font-bold text-white mb-3">పరీక్షా ప్రాధాన్య ప్రశ్నలు</h4>
              <ul className="space-y-2">
                {output.importantQuestions.map((q, idx) => (
                  <li key={idx} className="text-xs text-[#9CA3AF] bg-[#09090B] p-2.5 rounded-lg border border-[#27272A]">
                    📌 {q}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      ) : null}
    </div>
  );
};
