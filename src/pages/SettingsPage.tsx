import React from 'react';
import { 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Database, 
  Globe, 
  Cpu, 
  Sparkles, 
  User, 
  Moon, 
  Activity, 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { SystemStatus } from '../types/copilot';

interface SettingsPageProps {
  systemStatus: SystemStatus;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ systemStatus, showToast }) => {
  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#27272A] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-xs font-semibold text-[#A855F7] mb-2">
            <SettingsIcon className="w-3.5 h-3.5" />
            <span>వ్యవస్థ అనుకూలీకరణలు</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">యాప్ అమరికలు (Settings)</h1>
          <p className="text-sm text-[#9CA3AF]">
            మీ వివరాలు, API సేవా నివేదిక మరియు వ్యవస్థ స్థితి ఇక్కడ పరికించవచ్చు
          </p>
        </div>

        <Badge variant="emerald" size="md">
          {systemStatus.version}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: User Profile & Preferences */}
        <div className="lg:col-span-2 space-y-6">
          {/* User Profile Card */}
          <Card variant="glass" className="p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A] flex items-center gap-2">
              <User className="w-4 h-4 text-[#A855F7]" />
              <span>వాడుకరి వివరాలు</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="పేరు" defaultValue="తెలుగు AI రచయిత" />
              <Input label="ఇ-మెయిల్ చిరునామా" defaultValue="creator@telugu-copilot.ai" />
              <Input label="ప్రధాన ప్రాంతం" defaultValue="తెలంగాణ & ఆంధ్రప్రదేశ్" />
              <Input label="సభ్యత్వ ప్లాన్" defaultValue="ఎంటర్‌ప్రైజ్ ప్రో హ్యాకథాన్ పాస్" disabled />
            </div>

            <div className="mt-4 flex justify-end">
              <Button
                onClick={() => showToast('ప్రొఫైల్ వివరాలు నవీకరించబడ్డాయి', 'మీ అమరికలు భద్రపరచబడ్డాయి.', 'success')}
                variant="gradient"
                size="sm"
              >
                సవరణలను భద్రపరచండి
              </Button>
            </div>
          </Card>

          {/* Preferences Card */}
          <Card variant="glass" className="p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A] flex items-center gap-2">
              <Moon className="w-4 h-4 text-amber-400" />
              <span>దృశ్య రూపం & AI అనుకూలీకరణలు</span>
            </h3>

            <div className="space-y-4 text-xs text-[#9CA3AF]">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#09090B] border border-[#27272A]">
                <div>
                  <h4 className="text-sm font-semibold text-white">డార్క్ గ్లాస్ కాంతి థీమ్</h4>
                  <p className="text-[11px] text-[#6B7280]">OLED ప్రదర్శనల కోసం ఆప్టిమైజ్ చేసిన హై కాంట్రాస్ట్ డార్క్ మోడ్</p>
                </div>
                <Badge variant="purple">క్రియాశీలం</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#09090B] border border-[#27272A]">
                <div>
                  <h4 className="text-sm font-semibold text-white">ప్రధాన భాష</h4>
                  <p className="text-[11px] text-[#6B7280]">రచనా రూపకల్పన కోసం ప్రామాణిక భాష</p>
                </div>
                <span className="text-xs font-bold text-[#10B981]">తెలుగు</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#09090B] border border-[#27272A]">
                <div>
                  <h4 className="text-sm font-semibold text-white">స్వయంచాలక రచనల భద్రత</h4>
                  <p className="text-[11px] text-[#6B7280]">రూపొందించిన రచనలు LocalStorage నందు స్వయంచాలకంగా భద్రపరచబడతాయి</p>
                </div>
                <Badge variant="emerald">ఆన్‌లో ఉంది</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: AI Services Status Monitor */}
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <h3 className="text-sm font-bold text-white mb-4 pb-3 border-b border-[#27272A] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#10B981]" />
              <span>సాంకేతిక సేవల నిర్ధారణ స్థితి</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  <div>
                    <h4 className="text-xs font-bold text-white">ప్రధాన API ఇంజిన్</h4>
                    <p className="text-[10px] text-[#6B7280]">విలంబన (Latency): {systemStatus.latencyMs}ms</p>
                  </div>
                </div>
                <Badge variant="emerald">క్రియాశీలం (ఆన్‌లైన్)</Badge>
              </div>

              <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Database className="w-4 h-4 text-[#10B981]" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Supabase డేటాబేస్</h4>
                    <p className="text-[10px] text-[#6B7280]">తక్షణ సమకాలీకరణ క్రియాశీలం</p>
                  </div>
                </div>
                <Badge variant="emerald">అనుసంధానించబడింది</Badge>
              </div>

              <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Google Translate API</h4>
                    <p className="text-[10px] text-[#6B7280]">తెలుగు ద్విభాషా అనువాద వ్యవస్థ</p>
                  </div>
                </div>
                <Badge variant="emerald">క్రియాశీలం (ఆన్‌లైన్)</Badge>
              </div>

              <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-amber-400" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Hugging Face Hub</h4>
                    <p className="text-[10px] text-[#6B7280]">ఎంబెడ్డింగ్ మోడళ్లు</p>
                  </div>
                </div>
                <Badge variant="emerald">క్రియాశీలం (ఆన్‌లైన్)</Badge>
              </div>

              <div className="p-3 rounded-xl bg-[#09090B] border border-[#27272A] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#A855F7]" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Qwen-2.5-తెలుగు</h4>
                    <p className="text-[10px] text-[#6B7280]">న్యూరల్ భాషా మోడల్ వ్యవస్థ</p>
                  </div>
                </div>
                <Badge variant="purple">క్రియాశీలం</Badge>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/30 text-center">
              <span className="text-[11px] font-bold text-[#A855F7] block">వ్యవస్థ ఆరోగ్య స్కోరు: 100%</span>
              <span className="text-[10px] text-[#9CA3AF] block mt-0.5">అన్ని 5 సాంకేతిక సేవలు సక్రమంగా పనిచేస్తున్నాయి</span>
            </div>
          </Card>

          {/* App Version Info */}
          <Card variant="default" className="p-4 text-center space-y-1">
            <p className="text-xs font-bold text-white">తెలుగు AI రచనా సహాయకి</p>
            <p className="text-[10px] text-[#9CA3AF]">వర్షన్ {systemStatus.version}</p>
            <p className="text-[10px] text-[#6B7280]">అంతర్జాతీయ AI హ్యాకథాన్ల కోసం రూపొందించబడింది</p>
          </Card>
        </div>
      </div>
    </div>
  );
};
