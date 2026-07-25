import React from 'react';
import { motion } from 'framer-motion';
import { 
  Instagram, 
  Youtube, 
  Building2, 
  GraduationCap, 
  Sparkles, 
  Linkedin, 
  Mic, 
  MessageSquare, 
  Mail, 
  FileText, 
  ArrowRight,
  TrendingUp,
  Bookmark,
  Zap,
  Globe,
  Clock,
  Wand2
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { PageId } from '../hooks/useCopilot';
import { Template, GeneratedOutput } from '../types/copilot';

interface DashboardPageProps {
  templates: Template[];
  history: GeneratedOutput[];
  savedCount: number;
  onNavigate: (page: PageId) => void;
  onSelectTemplate: (template: Template) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  templates,
  history,
  savedCount,
  onNavigate,
  onSelectTemplate,
}) => {
  // Quick Actions Config (10 options) in newspaper Telugu
  const quickActions = [
    {
      id: 'tpl-1',
      title: 'ఇన్‌స్టాగ్రామ్ శీర్షిక (క్యాప్షన్)',
      desc: 'సామాజిక మాధ్యమాల శీర్షికలు, ఆకర్షణీయ ముఖ్యాంశాలు మరియు హ్యాష్‌ట్యాగ్‌లు.',
      icon: <Instagram className="w-6 h-6 text-pink-400" />,
      category: 'instagram' as const,
      color: 'from-pink-500/20 to-rose-500/20',
    },
    {
      id: 'tpl-2',
      title: 'యూట్యూబ్ ప్రసంగ పాఠం (స్క్రిప్ట్)',
      desc: 'వీడియో పరిచయం, ముఖ్యాంశాలు మరియు చానెల్ చందా ఆహ్వాన ప్రసంగం.',
      icon: <Youtube className="w-6 h-6 text-red-500" />,
      category: 'youtube' as const,
      color: 'from-red-500/20 to-orange-500/20',
    },
    {
      id: 'tpl-3',
      title: 'వ్యాపార ప్రకటనల ప్రచారం',
      desc: 'వ్యాపార విక్రయాలు మరియు ప్రత్యేక ఆఫర్ల ప్రకటన సందేశాలు.',
      icon: <Building2 className="w-6 h-6 text-emerald-400" />,
      category: 'business' as const,
      color: 'from-emerald-500/20 to-teal-500/20',
    },
    {
      id: 'tpl-5',
      title: 'బోధనా అంశాలు (నోట్స్)',
      desc: 'సులభమైన పాఠ్యాంశ వివరణలు మరియు విద్యార్థుల ప్రశ్నావళి.',
      icon: <GraduationCap className="w-6 h-6 text-[#A855F7]" />,
      category: 'teacher' as const,
      color: 'from-purple-500/20 to-indigo-500/20',
    },
    {
      id: 'tpl-4',
      title: 'పండుగ శుభాకాంక్షల సందేశాలు',
      desc: 'పండుగలు మరియు శుభకార్యాల ఆత్మీయ మంగళకర సందేశాలు.',
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      category: 'festival' as const,
      color: 'from-amber-500/20 to-yellow-500/20',
    },
    {
      id: 'tpl-6',
      title: 'ప్రొఫెషనల్ లింక్డ్‌ఇన్ వ్యాసాలు',
      desc: 'ఉద్యోగ ప్రగతి మరియు వ్యాపార ఆలోచనల కథనాలు.',
      icon: <Linkedin className="w-6 h-6 text-blue-400" />,
      category: 'linkedin' as const,
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      id: 'tpl-8',
      title: 'ప్రసంగ వ్యాసకర్త (స్పీచ్)',
      desc: 'సమావేశాలు మరియు సభల కోసం ప్రామాణిక ప్రసంగాలు.',
      icon: <Mic className="w-6 h-6 text-purple-400" />,
      category: 'speech' as const,
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      id: 'tpl-7',
      title: 'వాట్సాప్ వ్యాపార ప్రకటనలు',
      desc: 'వినియోగదారులకు చేరే సమాచార వర్తమాన ప్రచారాలు.',
      icon: <MessageSquare className="w-6 h-6 text-emerald-500" />,
      category: 'whatsapp' as const,
      color: 'from-emerald-500/20 to-green-500/20',
    },
    {
      id: 'tpl-10',
      title: 'ఈ-మెయిల్ రచనా వ్యవస్థ',
      desc: 'కార్యాలయ, వ్యాపార ఉత్తర ప్రత్యుత్తరాల ఇ-మెయిల్స్.',
      icon: <Mail className="w-6 h-6 text-indigo-400" />,
      category: 'email' as const,
      color: 'from-indigo-500/20 to-blue-500/20',
    },
    {
      id: 'tpl-9',
      title: 'బ్లాగ్ వ్యాస రూపకల్పన',
      desc: 'శోధన యంత్రాల్లో ప్రాధాన్యత పొందే బ్లాగ్ వ్యాసాలు.',
      icon: <FileText className="w-6 h-6 text-cyan-400" />,
      category: 'blog' as const,
      color: 'from-cyan-500/20 to-teal-500/20',
    },
  ];

  const stats = [
    { label: 'నేటి రచనల సంఖ్య', value: '14', change: '+28% వృద్ధి', icon: <Zap className="w-5 h-5 text-orange-500" /> },
    { label: 'భద్రపరిచిన వివరాలు', value: savedCount.toString(), change: 'భద్రపరిచిన నిధి', icon: <Bookmark className="w-5 h-5 text-emerald-600" /> },
    { label: 'అందుబాటులోని మూసలు', value: templates.length.toString(), change: '10 రకాలు', icon: <Wand2 className="w-5 h-5 text-amber-500" /> },
    { label: 'మద్దతు భాషలు', value: '3', change: 'తెలుగు, టాంగ్లీష్, ఆంగ్లం', icon: <Globe className="w-5 h-5 text-sky-500" /> },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Top Greeting Header */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#18181b] via-[#27272a] to-[#18181b] border border-slate-800 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-56 h-56 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-xs font-semibold text-amber-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ఆధునిక తెలుగు కృత్రిమ మేధ (AI) సహాయక వ్యవస్థ</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
              శుభోదయం 👋
            </h1>
            <p className="text-sm md:text-base text-slate-400 mt-1">
              ఈ రోజు ఏ విషయాంశాన్ని రూపొందిద్దాం?
            </p>
          </div>

          <Button
            onClick={() => onNavigate('generate')}
            variant="gradient"
            size="lg"
            leftIcon={<Wand2 className="w-5 h-5" />}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            రచనా వేదికను ప్రారంభించండి
          </Button>
        </div>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} variant="default" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
              {stat.icon}
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-xl font-bold text-slate-900">{stat.value}</span>
                <span className="text-[10px] text-emerald-600 font-semibold">{stat.change}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Action Cards (10 Cards Grid) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>త్వరిత రచనా సాధనాలు</span>
              <Badge variant="purple">10 AI సాధనాలు</Badge>
            </h2>
            <p className="text-xs text-slate-500">మీకు కావలసిన సాధనాన్ని ఎంచుకొని విషయాలను రూపొందించండి</p>
          </div>
          <button
            onClick={() => onNavigate('templates')}
            className="text-xs font-semibold text-orange-600 hover:underline flex items-center gap-1"
          >
            <span>అన్ని మూసలను చూడండి</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {quickActions.map((action) => {
            const matchingTpl = templates.find((t) => t.id === action.id) || templates[0];
            return (
              <motion.div
                key={action.id}
                whileHover={{ y: -5 }}
                className="group relative rounded-2xl bg-white border border-slate-200 hover:border-orange-300 p-5 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-lg overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${action.color} rounded-bl-full pointer-events-none opacity-30 group-hover:opacity-70 transition-opacity`} />

                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    {action.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {action.desc}
                  </p>
                </div>

                <Button
                  onClick={() => onSelectTemplate(matchingTpl)}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs justify-between group-hover:border-amber-500 group-hover:bg-[#18181b] group-hover:text-white"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  రూపొందించండి
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Two Column Section: Recent Activity & Pinned Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Generations List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>ఇటీవల రూపొందించిన రచనలు</span>
            </h3>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1"
            >
              <span>చరిత్రను వీక్షించండి</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {history.slice(0, 3).map((item) => (
              <Card key={item.id} variant="default" className="hover:border-orange-300 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge variant="purple">{item.category}</Badge>
                      <Badge variant="emerald">{item.platform}</Badge>
                      <span className="text-[10px] text-slate-400">{item.createdAt}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">{item.content}</p>
                  </div>
                  <Button
                    onClick={() => onNavigate('history')}
                    variant="ghost"
                    size="sm"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    పరిశీలించండి
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Pinned / Favorite Templates (1 col) */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-500" />
            <span>ముఖ్యమైన మూసలు (టెంప్లేట్లు)</span>
          </h3>

          <div className="space-y-3">
            {templates.filter(t => t.isFavorite).slice(0, 4).map((tpl) => (
              <Card 
                key={tpl.id} 
                variant="hover-lift"
                onClick={() => onSelectTemplate(tpl)}
                className="p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{tpl.title}</h4>
                    <p className="text-[10px] text-slate-500">{tpl.estimatedTime} • {tpl.defaultPlatform}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
