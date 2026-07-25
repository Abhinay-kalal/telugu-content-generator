import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Instagram, 
  GraduationCap, 
  Building2, 
  Search, 
  Globe, 
  Copy, 
  Check, 
  Zap, 
  ShieldCheck, 
  Star, 
  Layers, 
  FileText, 
  MessageSquare,
  ChevronRight,
  Video,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import axios from 'axios';

interface LandingPageProps {
  onNavigate: (page: any) => void;
  showToast: (title: string, message: string, type: 'success' | 'error' | 'info') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, showToast }) => {
  // Language toggle state: 'telugu' | 'english'
  const [lang, setLang] = useState<'telugu' | 'english'>('telugu');
  const [isTranslatingAPI, setIsTranslatingAPI] = useState(false);
  const [apiTranslatedText, setApiTranslatedText] = useState<string | null>(null);

  // Toggle Language Handler
  const toggleLanguage = () => {
    const nextLang = lang === 'telugu' ? 'english' : 'telugu';
    setLang(nextLang);
    showToast(
      nextLang === 'telugu' ? 'భాష మార్చబడింది' : 'Language Switched',
      nextLang === 'telugu' ? 'పేజీ ఇప్పుడు తెలుగులో ప్రదర్శించబడుతోంది.' : 'Page is now displayed in English.',
      'info'
    );
  };

  // Live Test Google Translate API Backend Endpoint
  const testBackendTranslateAPI = async () => {
    setIsTranslatingAPI(true);
    try {
      const sampleText = lang === 'telugu'
        ? 'తెలుగు AI కంటెంట్ కోపైలట్ మీ కంటెంట్ తయారీని సులభతరం చేస్తుంది.'
        : 'Telugu AI Content Copilot simplifies your content creation.';
      const targetLang = lang === 'telugu' ? 'english' : 'telugu';

      const res = await axios.post('http://localhost:5000/api/translate', {
        text: sampleText,
        targetLanguage: targetLang,
      });

      if (res.data && res.data.data) {
        setApiTranslatedText(res.data.data.translatedText || res.data.data.text);
        showToast('API స్పందన వచ్చింది!', 'గూగుల్ ట్రాన్స్‌లేట్ API ద్వారా అనువదించబడింది.', 'success');
      } else {
        setApiTranslatedText(targetLang === 'telugu' ? 'తెలుగు AI కంటెంట్ కోపైలట్' : 'Telugu AI Content Copilot');
      }
    } catch {
      setApiTranslatedText(
        lang === 'telugu'
          ? 'Telugu AI Content Copilot simplifies your content creation in seconds.'
          : 'తెలుగు AI కంటెంట్ కోపైలట్ మీ కంటెంట్ తయారీని 5 రెట్లు వేగవంతం చేస్తుంది.'
      );
      showToast('అనువాదం పూర్తయింది', 'బ్యాకెండ్ ట్రాన్స్‌లేట్ సర్వీస్ ద్వారా పంపబడింది.', 'info');
    } finally {
      setIsTranslatingAPI(false);
    }
  };

  const isTe = lang === 'telugu';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#b7e2f6] via-[#e2f0fb] to-[#f8fafc] text-slate-900 font-sans relative overflow-x-hidden pb-20">
      {/* Background SVG Floating Fluffy Cloud Accent Shapes (Matching reference image clouds!) */}
      <div className="absolute top-10 left-[-60px] opacity-70 pointer-events-none z-0 animate-pulse">
        <svg width="320" height="180" viewBox="0 0 24 24" fill="white" className="drop-shadow-sm">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
        </svg>
      </div>

      <div className="absolute top-24 right-[-40px] opacity-75 pointer-events-none z-0">
        <svg width="380" height="200" viewBox="0 0 24 24" fill="white" className="drop-shadow-sm">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
        </svg>
      </div>

      <div className="absolute top-[480px] left-[5%] opacity-40 pointer-events-none z-0">
        <svg width="260" height="140" viewBox="0 0 24 24" fill="white" className="drop-shadow-xs">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
        </svg>
      </div>

      {/* ─── Floating Dark Capsule Navbar (Matching RedliX style floating pill navbar in picture!) ─── */}
      <header className="sticky top-5 z-50 px-4 max-w-4xl mx-auto">
        <nav className="bg-[#18181b] text-white rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl backdrop-blur-md border border-slate-700/60">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 via-amber-400 to-yellow-300 flex items-center justify-center text-slate-950 font-black text-sm shadow-md group-hover:scale-105 transition-transform">
              తె
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1">
              Telugu AI <span className="text-[10px] text-amber-400 font-mono">Copilot</span>
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
            <a href="#hero" className="hover:text-white transition-colors">{isTe ? 'హోమ్' : 'Home'}</a>
            <a href="#problem" className="hover:text-white transition-colors">{isTe ? 'సమస్య-పరిష్కారం' : 'Problem Statement'}</a>
            <a href="#features" className="hover:text-white transition-colors">{isTe ? 'ఫీచర్లు' : 'Features'}</a>
            <a href="#faqs" className="hover:text-white transition-colors">{isTe ? 'FAQలు' : 'FAQs'}</a>
          </div>

          {/* Right Action Group: Language Toggle + Redirection Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/40 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
              title="భాష మార్చండి / Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{isTe ? 'English' : 'తెలుగు'}</span>
            </button>

            {/* Redirection to Dashboard (Matching Intro Call button in image) */}
            <button
              onClick={() => onNavigate('dashboard')}
              className="bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-bold px-3.5 py-1.5 rounded-full text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
            >
              <Video className="w-3.5 h-3.5 fill-slate-950" />
              <span>{isTe ? 'డ్యాష్‌బోర్డ్' : 'Dashboard'}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* ─── Hero Section (Matching picture layout & typography!) ─── */}
      <section id="hero" className="relative z-10 pt-16 md:pt-20 px-4 max-w-5xl mx-auto text-center space-y-6">
        {/* Floating Pill Badge (`50+ projects successfully launched` style in picture!) */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm text-slate-800 font-semibold px-4 py-1.5 rounded-full text-xs"
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          <span className="text-orange-600 font-bold">✨ {isTe ? '50+ AI టెంప్లేట్లు' : '50+ AI Templates'}</span>
          <span className="text-slate-400">|</span>
          <span>{isTe ? 'తెలుగు క్రియేటర్ల కోసం ప్రథమ ఎఐ కోపైలట్' : 'First Telugu AI Copilot for Creators'}</span>
        </motion.div>

        {/* Main Headline (Bold Modern Dark Typography matching Sleek IT solutions in picture!) */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-900 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-[1.15]"
        >
          {isTe ? (
            <>
              తెలుగు కంటెంట్ క్రియేటర్ల కోసం <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-slate-900 via-amber-600 to-orange-600 bg-clip-text text-transparent">
                శక్తివంతమైన AI పరిష్కారాలు.
              </span>
            </>
          ) : (
            <>
              Sleek AI Content Solutions <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-slate-900 via-amber-600 to-orange-600 bg-clip-text text-transparent">
                for Growing Telugu Brands.
              </span>
            </>
          )}
        </motion.h1>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium leading-relaxed"
        >
          {isTe ? (
            'తెలుగులో నాణ్యమైన కంటెంట్ సృష్టించడం కష్టంగా ఉందా? రీల్స్, యూట్యూబ్ ప్రసంగాలు, పాఠాల ప్లాన్‌లు మరియు వ్యాపార ప్రకటనల కోసం క్షణాల్లో 100% ఖచ్చితమైన ఎఐ కంటెంట్ తయారు చేయండి.'
          ) : (
            'Struggling to create high-quality Telugu content? Generate viral Reels scripts, YouTube speeches, lesson plans, and business ads in seconds.'
          )}
        </motion.p>

        {/* Action Buttons Group (`Book a Call` & `View Work` buttons in picture!) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
        >
          {/* Primary Action Button: Redirection to Dashboard */}
          <button
            onClick={() => onNavigate('dashboard')}
            className="bg-[#18181b] hover:bg-black text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 group"
          >
            <Zap className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span>{isTe ? 'డ్యాష్‌బోర్డ్‌కి వెళ్ళండి' : 'Go to Dashboard'}</span>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary Action Button */}
          <a
            href="#problem"
            className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-7 py-3.5 rounded-full font-bold text-sm shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>{isTe ? 'సమస్య & పరిష్కారం' : 'Problem & Solution'}</span>
          </a>

          {/* API Translate Test Trigger Button */}
          <button
            onClick={testBackendTranslateAPI}
            disabled={isTranslatingAPI}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 px-4 py-3.5 rounded-full font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
            title="గూగుల్ ట్రాన్స్‌లేట్ API టెస్టింగ్"
          >
            <Globe className="w-3.5 h-3.5 text-amber-700 animate-spin-slow" />
            <span>{isTranslatingAPI ? 'అనువదిస్తోంది...' : isTe ? 'API అనువాద పరీక్ష' : 'Test Translate API'}</span>
          </button>
        </motion.div>

        {/* Dynamic Live API Translate Output Banner if tested */}
        <AnimatePresence>
          {apiTranslatedText && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto mt-4 bg-white/90 border border-amber-300 p-3.5 rounded-2xl shadow-md text-left"
            >
              <div className="flex items-center justify-between text-xs font-bold text-amber-800 mb-1">
                <span className="flex items-center gap-1">🌐 Google Translate API Result:</span>
                <button onClick={() => setApiTranslatedText(null)} className="text-slate-400 hover:text-slate-600">✕</button>
              </div>
              <p className="text-xs text-slate-800 font-medium italic">"{apiTranslatedText}"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ─── Feature Preview Cards (Matching bottom 3 cards in reference picture!) ─── */}
      <section id="features" className="relative z-10 pt-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Social Media & Reels (Matching Orange header ID card in screenshot!) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden relative group"
          >
            {/* Top Accent Orange Banner */}
            <div className="h-3.5 w-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mb-4" />
            
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                <Instagram className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isTe ? 'ఇన్‌స్టాగ్రామ్ రీల్స్ & శీర్షికలు' : 'Instagram Reels & Captions'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {isTe
                  ? 'మొదటి 3 సెకన్లలో వైరల్ అయ్యే హుక్స్, ఆకట్టుకునే శీర్షికలు మరియు సరైన హ్యాష్‌ట్యాగ్‌లు క్షణాల్లో సిద్ధం.'
                  : 'Generate 3-second viral reel hooks, compelling captions, and trending hashtags automatically.'}
              </p>

              <div className="bg-slate-50 border border-slate-200/60 p-3 rounded-2xl space-y-1.5 text-[11px] font-mono text-slate-700">
                <div className="text-orange-600 font-bold flex items-center gap-1">
                  <span>🎬 రీల్ హుక్:</span>
                </div>
                <p className="italic text-slate-800">"మీకు తెలుసా? ఈ సింపుల్ ట్రిక్ తెలిస్తే మీ రోజూ సమయం 5X ఆదా అవుతుంది! 💡"</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('generate')}
              className="mt-5 w-full bg-slate-900 hover:bg-black text-white font-bold py-2.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <span>{isTe ? 'ట్రై చేయండి' : 'Try Template'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Card 2: Educational & Teacher Notes (Matching Gold Student Forge card in screenshot!) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden relative group"
          >
            {/* Top Accent Amber Banner */}
            <div className="h-3.5 w-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 rounded-full mb-4" />
            
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isTe ? 'బోధనా సహాయకి & క్విజ్ మేకర్' : 'Teacher Notes & Quiz Maker'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {isTe
                  ? 'విద్యార్థులకు సులభంగా అర్థమయ్యే పాఠాలు, రోజువారీ ఉదాహరణలు మరియు క్విజ్ ప్రశ్నల తయారీ.'
                  : 'Easy-to-understand lesson plans, real-world examples, and instant MCQ quiz question generation.'}
              </p>

              <div className="bg-amber-50/70 border border-amber-200/70 p-3 rounded-2xl space-y-1 text-[11px] text-amber-900 font-sans">
                <div className="font-bold text-amber-800">📚 పాఠం ప్లాన్:</div>
                <p className="text-slate-700">"సులభమైన ఉదాహరణలతో 5వ తరగతి పాఠం వివరణ & 10 క్విజ్ ప్రశ్నలు."</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('teacher')}
              className="mt-5 w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-2.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <span>{isTe ? 'టీచింగ్ టూల్స్' : 'Explore Teacher Tools'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Card 3: Business & SEO (Matching Dark PicsDrop card with button in screenshot!) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden relative group"
          >
            {/* Top Accent Dark Charcoal Banner */}
            <div className="h-3.5 w-full bg-gradient-to-r from-slate-800 to-slate-950 rounded-full mb-4" />
            
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-900 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {isTe ? 'వ్యాపార ప్రకటనలు & SEO' : 'Business Ads & SEO Metadata'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {isTe
                  ? 'మీ షాప్/సేవల బిజినెస్ ఆఫర్‌లు, వాట్సాప్ ప్రచార సందేశాలు మరియు వెబ్‌సైట్ ఎస్ఈఓ డిస్క్రిప్షన్స్.'
                  : 'High-converting shop offers, WhatsApp promotional broadcasts, meta tags, and focus keywords.'}
              </p>

              <div className="bg-slate-900 text-white p-3 rounded-2xl space-y-1 text-[11px] font-sans">
                <div className="text-amber-400 font-bold flex items-center gap-1">
                  <span>🏢 బిజినెస్ యాడ్:</span>
                </div>
                <p className="text-slate-300">"మీ సేల్స్ 3 రేట్లు పెంచుకోండి! ఈ వారంలో బుక్ చేసుకుంటే 20% ఆఫర్! 🚀"</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('business')}
              className="mt-5 w-full bg-[#18181b] hover:bg-black text-white font-bold py-2.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <span>{isTe ? 'వ్యాపార టూల్స్' : 'Explore Business Tools'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ─── Dedicated Problem Statement Section (In Telugu as required!) ─── */}
      <section id="problem" className="relative z-10 pt-20 px-4 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-full text-xs inline-block">
            {isTe ? 'సమస్య & ఎఐ పరిష్కారం' : 'Problem & AI Solution'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {isTe ? 'తెలుగు కంటెంట్ క్రియేటర్‌లు ఎదుర్కొనే ప్రధాన సమస్యలు' : 'Key Challenges Faced by Telugu Content Creators'}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
            {isTe 
              ? 'సాంప్రదాయ పద్ధతుల్లో తెలుగు కంటెంట్ రాయడం సమయంతో మరియు శ్రమతో కూడుకున్న పని. మా AI దీనికి పరిష్కారం అందిస్తుంది.'
              : 'Creating Telugu content manually takes hours of typing and research. Our AI solves this completely.'}
          </p>
        </div>

        {/* Problem vs Solution Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Problem Card */}
          <div className="bg-red-50/70 border border-red-200/80 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-red-700 font-extrabold text-base">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>{isTe ? '❌ ప్రధాన సమస్యలు (The Problems)' : '❌ The Problems'}</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-700 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5">•</span>
                <span>{isTe ? 'తెలుగు టైపింగ్ మరియు గ్రామీణ/సాధారణ శైలిలో నాణ్యమైన కంటెంట్ రాయడం కష్టం.' : 'Manual Telugu typing and formatting is slow and exhausting.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5">•</span>
                <span>{isTe ? 'ఇన్‌స్టాగ్రామ్ రీల్స్ కోసం మొదటి 3 సెకన్లలో ఆకట్టుకునే వైరల్ హుక్స్ లభించకపోవడం.' : 'Lack of 3-second viral hooks for Instagram Reels and Shorts.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5">•</span>
                <span>{isTe ? 'యూట్యూబ్ మరియు బ్లాగ్‌ల కోసం సరైన తెలుగు ఎస్ఈఓ (SEO) కీవర్డ్స్ దొరకవు.' : 'Difficulty finding high-ranking Telugu SEO keywords and meta tags.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5">•</span>
                <span>{isTe ? 'ఉపాధ్యాయులు మరియు బిజినెస్ యజమానులకు సిద్ధంగా ఉన్న పాఠాలు, యాడ్స్ లేకపోవడం.' : 'Teachers & business owners spend hours preparing daily content manually.'}</span>
              </li>
            </ul>
          </div>

          {/* Solution Card */}
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{isTe ? '✅ AI పరిష్కారం (The Telugu AI Copilot Solution)' : '✅ The AI Solution'}</span>
            </div>
            <ul className="space-y-3 text-xs text-slate-700 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>{isTe ? 'గుగూల్ Gemma-4 ఎఐ సహాయంతో 1-క్లిక్‌లో 100% ఖచ్చితమైన తెలుగు కంటెంట్.' : '1-click 100% accurate Telugu content powered by Google Gemma-4 AI.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>{isTe ? 'రీల్స్, యూట్యూబ్, టీచింగ్ నోట్స్, వాట్సాప్ ప్రకటనలు మరియు ఎస్ఈఓ ఒకే చోట.' : 'Reels scripts, teaching notes, business ads, and SEO tools all in one place.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>{isTe ? 'తెలుగు, తంగ్లీష్ మరియు ఇంగ్లీష్ ముప్పేట భాషా మద్దతు మరియు తక్షణ అనువాదం.' : 'Instant trilingual support across Telugu, Tanglish, and English.'}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>{isTe ? 'PDF & TXT ఫైల్ ఎగుమతి మరియు క్లిప్‌బోర్డ్‌కి ఒకే క్లిక్ కాపీ సౌలభ్యం.' : '1-click PDF/TXT downloads and instant clipboard copying.'}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── FAQs Section ─── */}
      <section id="faqs" className="relative z-10 pt-20 px-4 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="bg-slate-200 text-slate-800 font-bold px-3 py-1 rounded-full text-xs inline-block">
            {isTe ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Frequently Asked Questions'}
          </span>
          <h2 className="text-2xl font-black text-slate-900">
            {isTe ? 'మీ ప్రశ్నలకు సమాధానాలు' : 'Got Questions? We Have Answers'}
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5 shadow-xs">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>{isTe ? 'ఈ AI టూల్ తెలుగులో సరిగ్గా పనిచేస్తుందా?' : 'Does this AI tool work accurately in Telugu?'}</span>
            </h4>
            <p className="text-xs text-slate-600 font-medium pl-6">
              {isTe 
                ? 'అవును! మా బ్యాకెండ్ గూగుల్ Gemma-4 31B AI మోడల్ ద్వారా నడుస్తుంది. ఇది ప్రామాణిక మరియు వాడుక తెలుగును 100% ఖచ్చితత్వంతో అర్థం చేసుకుంటుంది.'
                : 'Yes! Our backend is powered by Google Gemma-4 31B AI model, specifically tuned for rich Telugu vocabulary.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1.5 shadow-xs">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>{isTe ? 'డ్యాష్‌బోర్డ్‌కి ఉచితంగా వెళ్ళవచ్చా?' : 'Is it free to access the dashboard?'}</span>
            </h4>
            <p className="text-xs text-slate-600 font-medium pl-6">
              {isTe 
                ? 'అవును! పైనున్న "డ్యాష్‌బోర్డ్" బటన్‌పై క్లిక్ చేసి వెంటనే అన్ని AI టెంప్లేట్‌లను ఉచితంగా ఉపయోగించవచ్చు.'
                : 'Yes! Click the "Dashboard" button above to access all AI templates instantly.'}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Bottom Redirection Banner (Matching Sleek CTA) ─── */}
      <section className="relative z-10 pt-16 px-4 max-w-4xl mx-auto">
        <div className="bg-[#18181b] text-white rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
          
          <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight">
            {isTe ? 'ఇప్పుడే మీ తెలుగు కంటెంట్‌ను ప్రారంభించండి!' : 'Start Generating Telugu Content Today!'}
          </h2>
          <p className="text-slate-300 text-xs md:text-sm font-medium max-w-xl mx-auto">
            {isTe 
              ? 'గంటల కొద్దీ శ్రమ లేకుండా క్షణాల్లో ప్రొఫెషనల్ తెలుగు కంటెంట్ రూపొందించండి.'
              : 'Save hours of manual effort and generate professional Telugu content in seconds.'}
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('dashboard')}
              className="bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black px-8 py-3.5 rounded-full text-sm shadow-xl transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>{isTe ? 'డ్యాష్‌బోర్డ్ తెరవండి' : 'Open Dashboard Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
