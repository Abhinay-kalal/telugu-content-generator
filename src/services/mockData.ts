import { Template, GeneratedOutput, SystemStatus, NotificationItem } from '../types/copilot';

export const INITIAL_TEMPLATES: Template[] = [
  {
    id: 'tpl-1',
    title: 'ఇన్‌స్టాగ్రామ్ రీల్స్ & శీర్షిక (క్యాప్షన్)',
    description: 'అత్యధిక పాఠకాదరణ పొందే రీల్ ముఖ్యాంశాలు, శీర్షికలు మరియు హ్యాష్‌ట్యాగ్‌లను రూపొందించండి.',
    category: 'instagram',
    iconName: 'Instagram',
    estimatedTime: '3 సెకన్లు',
    defaultPlatform: 'ఇన్‌స్టాగ్రామ్',
    popular: true,
    isFavorite: true,
    promptPattern: 'తెలుగులో ఇన్‌స్టాగ్రామ్ రీల్ ప్రసంగం, పరిచయం మరియు శీర్షికను రూపొందించు.',
  },
  {
    id: 'tpl-2',
    title: 'యూట్యూబ్ ప్రసంగ పాఠం (స్క్రిప్ట్)',
    description: 'ఆకట్టుకునే పరిచయం, ముఖ్యాంశాలు మరియు చానెల్ చందా ఆహ్వాన ప్రసంగ పాఠం.',
    category: 'youtube',
    iconName: 'Youtube',
    estimatedTime: '5 సెకన్లు',
    defaultPlatform: 'యూట్యూబ్',
    popular: true,
    isFavorite: true,
    promptPattern: 'పూర్తి యూట్యూబ్ ప్రసంగ పాఠాన్ని రూపొందించు.',
  },
  {
    id: 'tpl-3',
    title: 'వ్యాపార ప్రకటనల ప్రచారం',
    description: 'మీ స్థానిక సంస్థ లేదా సేవలకు వినియోగదారులను ఆకర్షించే ప్రత్యేక ఆఫర్ సందేశాలు.',
    category: 'business',
    iconName: 'Building2',
    estimatedTime: '4 సెకన్లు',
    defaultPlatform: 'వాట్సాప్ / ఫేస్‌బుక్',
    popular: true,
    isFavorite: false,
    promptPattern: 'వ్యాపార ప్రచారం కోసం ప్రకటన సందేశాన్ని రూపొందించు.',
  },
  {
    id: 'tpl-4',
    title: 'పండుగ శుభాకాంక్షల సందేశాలు',
    description: 'సంక్రాంతి, ఉగాది, దసరా, దీపావళి మరియు శుభకార్యాల కోసం ఆత్మీయ శుభాకాంక్షల సందేశాలు.',
    category: 'festival',
    iconName: 'Sparkles',
    estimatedTime: '2 సెకన్లు',
    defaultPlatform: 'వాట్సాప్ స్టేటస్',
    popular: true,
    isFavorite: true,
    promptPattern: 'ప్రామాణిక పత్రికా శైలిలో పండుగ శుభాకాంక్షలను రూపొందించు.',
  },
  {
    id: 'tpl-5',
    title: 'బోధనా అంశాలు & ప్రశ్నావళి',
    description: 'ఉపాధ్యాయుల కోసం సులభమైన పాఠ్యాంశ వివరణలు, నిత్యజీవిత అనువర్తనాలు మరియు మదింపు ప్రశ్నావళి.',
    category: 'teacher',
    iconName: 'GraduationCap',
    estimatedTime: '4 సెకన్లు',
    defaultPlatform: 'తరగతి గది',
    popular: true,
    isFavorite: false,
    promptPattern: 'విద్యార్థులకు సులభంగా అర్థమయ్యేలా పాఠ్యాంశ వివరణ మరియు ప్రశ్నావళిని రూపొందించు.',
  },
  {
    id: 'tpl-6',
    title: 'ప్రొఫెషనల్ లింక్డ్‌ఇన్ వ్యాసాలు',
    description: 'మీ ఉద్యోగ అనుభవాలు మరియు వ్యాపార ఆలోచనలను ప్రామాణిక శైలిలో రూపొందించండి.',
    category: 'linkedin',
    iconName: 'Linkedin',
    estimatedTime: '3 సెకన్లు',
    defaultPlatform: 'లింక్డ్‌ఇన్',
    popular: false,
    isFavorite: false,
    promptPattern: 'వ్యాపార ప్రగతిపై ప్రొఫెషనల్ లింక్డ్‌ఇన్ వ్యాసాన్ని వ్రాయి.',
  },
  {
    id: 'tpl-7',
    title: 'వాట్సాప్ వ్యాపార ప్రకటనలు',
    description: 'వినియోగదారులకు నేరుగా చేరే సంక్షిప్త, ప్రాముఖ్యత కలిగిన వాట్సాప్ ప్రచార సందేశాలు.',
    category: 'whatsapp',
    iconName: 'MessageSquare',
    estimatedTime: '2 సెకన్లు',
    defaultPlatform: 'వాట్సాప్ బిజినెస్',
    popular: true,
    isFavorite: false,
    promptPattern: 'వినియోగదారులకు చేరే వాట్సాప్ ప్రచార సందేశాన్ని వ్రాయి.',
  },
  {
    id: 'tpl-8',
    title: 'ప్రసంగ వ్యాసకర్త (స్పీచ్ క్రియేటర్)',
    description: 'వార్షికోత్సవాలు, ప్రారంభోత్సవాలు మరియు సభా వేదికల కోసం ప్రామాణికమైన తెలుగు ప్రసంగాలు.',
    category: 'speech',
    iconName: 'Mic',
    estimatedTime: '5 సెకన్లు',
    defaultPlatform: 'సభా వేదిక',
    popular: false,
    isFavorite: true,
    promptPattern: 'సభా ప్రాంగణాల కోసం ప్రామాణిక స్వాగత ప్రసంగాన్ని వ్రాయి.',
  },
  {
    id: 'tpl-9',
    title: 'బ్లాగ్ వ్యాస రూపకల్పన',
    description: 'శోధన యంత్రాలలో ప్రథమ ప్రాధాన్యత పొందే శీర్షికలతో కూడిన సంపూర్ణ తెలుగు వ్యాసం.',
    category: 'blog',
    iconName: 'FileText',
    estimatedTime: '6 సెకన్లు',
    defaultPlatform: 'వెబ్‌సైట్ బ్లాగ్',
    popular: false,
    isFavorite: false,
    promptPattern: 'సంపూర్ణ బ్లాగ్ వ్యాసాన్ని రూపొందించు.',
  },
  {
    id: 'tpl-10',
    title: 'ప్రొఫెషనల్ ఈ-మెయిల్ రచనా వ్యవస్థ',
    description: 'కార్యాలయ బాధ్యతలకు మరియు వ్యాపార భాగస్వాములకు పంపే ప్రామాణిక ఇ-మెయిల్స్.',
    category: 'email',
    iconName: 'Mail',
    estimatedTime: '3 సెకన్లు',
    defaultPlatform: 'ఇ-మెయిల్',
    popular: false,
    isFavorite: false,
    promptPattern: 'వ్యాపార సేవలు లేదా కార్యాలయ బాధ్యతలపై ఇ-మెయిల్ వ్రాయి.',
  },
];

export const INITIAL_HISTORY: GeneratedOutput[] = [
  {
    id: 'hist-1',
    title: 'సంక్రాంతి పండుగ మంగళకర శుభాకాంక్షలు 🌾',
    content: `🌾 **మీకు మరియు మీ కుటుంబ సభ్యులకు సంక్రాంతి శుభాకాంక్షలు!** 🌾

ఈ పంటల పండుగ మీ జీవితంలో నూతన వెలుగులు, సుఖసంతోషాలు మరియు ఆరోగ్య ఆనందాలను నింపాలని కోరుకుంటున్నాము! ✨

మన తెలుగు వారి ఆచారం మరియు సంస్కృతిని ప్రతిబింబించే ఈ శుభవేళ మీ ఆకాంక్షలన్నీ నెరవేరాలని ఆశిస్తున్నాము. 🙏

#తెలుగుపండుగ #సంక్రాంతి2026 #శుభాకాంక్షలు #తెలుగుసంస్కృతి`,
    hashtags: ['#సంక్రాంతి2026', '#తెలుగుపండుగ', '#SankrantiWishes', '#TeluguCulture', '#FestivalVibes'],
    seoKeywords: ['సంక్రాంతి శుభాకాంక్షలు', 'తెలుగు పండుగ సందేశాలు', 'Sankranti telugu wishes'],
    callToAction: 'ఈ మంగళకర సందేశాన్ని మీ ఆత్మీయులకు వాట్సాప్‌లో పంచుకోండి! 📲',
    imagePrompt: 'Traditional Telugu village celebrating Sankranti festival, colorful rangoli muggulu, sugarcane, boiling milk in clay pot, sunrise lighting, photorealistic 8k.',
    translation: 'Happy Sankranti harvest festival to you and your family! May this festival bring new light and joy into your life.',
    category: 'festival',
    platform: 'వాట్సాప్ స్టేటస్',
    language: 'telugu',
    createdAt: 'ఉదయం 10:15',
    isSaved: true,
  },
  {
    id: 'hist-2',
    title: 'డిజిటల్ ప్రచార సేవల ప్రత్యేక ప్రకటన 🚀',
    content: `🚀 **మీ వ్యాపారాన్ని డిజిటల్ మాధ్యమాల ద్వారా విస్తరించుకోండి!**

మీ సంస్థ లేదా వ్యాపారానికి నూతన వినియోగదారులను ఆకర్షించాలనుకుంటున్నారా? 📈
మా ప్రత్యేక డిజిటల్ ప్రచార సేవల ద్వారా మీ విక్రయాలను 3 రెట్లు పెంచుకోండి!

✨ **మా ప్రత్యేకతలు:**
- ఇన్‌స్టాగ్రామ్ & ఫేస్‌బుక్ ప్రకటనల ప్రచారం
- గూగుల్ మ్యాప్స్ బిజినెస్ ఖాతా నిర్వహణ
- నాణ్యమైన ప్రచార పత్రాలు & వీడియో డిజైన్లు
- వాట్సాప్ వ్యాపార ప్రచారాలు

🎁 **ప్రత్యేక ఆఫర్:** ఈ వారంలో నమోదు చేసుకుంటే 20% రాయితీ!

📞 **సంప్రదించాల్సిన సంఖ్య:** +91 98765 43210`,
    hashtags: ['#TeluguBusiness', '#DigitalMarketingTelugu', '#BusinessGrowth', '#HyderabadBusiness'],
    seoKeywords: ['Telugu business marketing', 'Digital agency Telugu', 'Business promo Hyderabad'],
    callToAction: 'వెంటనే సంప్రదించండి లేదా వాట్సాప్‌లో సందేశం పంపండి! 📞',
    imagePrompt: 'Modern Hyderabad digital marketing agency studio, glowing neon charts showing 300% sales growth, dark purple gradient theme, 3D render.',
    translation: 'Grow your business digitally! Increase your sales 3X with our specialized marketing services in Telugu.',
    category: 'business',
    platform: 'ఇన్‌స్టాగ్రామ్ & వాట్సాప్',
    language: 'telugu',
    createdAt: 'సాయంత్రం 04:30',
    isSaved: true,
  },
  {
    id: 'hist-3',
    title: 'కృత్రిమ మేధ (AI) పాఠ్యాంశ వివరణ 🤖',
    content: `# కృత్రిమ మేధ (Artificial Intelligence) అంటే ఏమిటి? 🤖

## 1. సులభమైన వివరణ
కృత్రిమ మేధ (Artificial Intelligence) అనేది మానవ ఆలోచనా సామర్థ్యాన్ని కంప్యూటర్లు మరియు సాంకేతిక పరికరాల ద్వారా అనుకరించే ఆధునిక విజ్ఞాన సాంకేతికత.

## 2. నిత్యజీవిత అనువర్తనాలు:
- గూగుల్ మ్యాప్స్ ద్వారా మార్గదర్శకత్వం (Navigation)
- యూట్యూబ్ మరియు సామాజిక మాధ్యమాలలో సిఫార్సులు
- తెలుగు AI ద్వారా పాఠాలు, వ్యాసాలు రూపొందించడం

## 3. ముఖ్యాంశ సారాంశం:
కృత్రిమ మేధ అనేది మన సమయాన్ని ఆదా చేస్తూ పనులను వేగంగా, సమర్థవంతంగా నిర్వహించేందుకు తోడ్పడే సాంకేతిక సాధనం.`,
    hashtags: ['#TeluguEducation', '#LearnAIInTelugu', '#TechInTelugu', '#TeluguNotes'],
    seoKeywords: ['AI basics in Telugu', 'ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ పాఠం', 'Telugu learning guide'],
    callToAction: 'ఈ అధ్యయన పత్రాన్ని మీ సహ విద్యార్థులతో పంచుకోండి 📚',
    imagePrompt: 'Educational vector chart showing artificial intelligence connecting with human brain neurons, glowing purple and teal colors.',
    translation: 'What is Artificial Intelligence? Simplified explanation in Telugu with everyday examples.',
    category: 'teacher',
    platform: 'తరగతి గది',
    language: 'telugu',
    createdAt: 'మధ్యాహ్నం 02:20',
    isSaved: false,
  },
];

export const INITIAL_SYSTEM_STATUS: SystemStatus = {
  apiStatus: 'operational',
  supabaseStatus: 'connected',
  googleTranslateStatus: 'operational',
  huggingFaceStatus: 'operational',
  qwenStatus: 'online',
  version: 'v2.4.0-PROD',
  latencyMs: 42,
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '✨ తెలుగు AI సహాయకి స్వాగతం!',
    message: 'సామాజిక మాధ్యమ శీర్షికలు, పాఠ్యాంశాలు, వ్యాపార ప్రకటనలు మరియు ప్రసంగాలను సులభంగా రూపొందించుకోండి.',
    time: 'ఇప్పుడే',
    read: false,
    type: 'system',
  },
  {
    id: 'notif-2',
    title: '🚀 Qwen-2.5 తెలుగు భాషా మోడల్ సిద్ధమైంది',
    message: 'ప్రామాణిక పత్రికా శైలి తెలుగు భాషా మోడల్ క్రియాశీలంగా ఉంది.',
    time: '10 నిమిషాల క్రితం',
    read: false,
    type: 'system',
  },
  {
    id: 'notif-3',
    title: '💾 భద్రపరచబడిన రచన',
    message: 'మీ సంక్రాంతి శుభాకాంక్షల ప్రచార రచన భద్రపరచబడింది.',
    time: '2 గంటల క్రితం',
    read: true,
    type: 'saved',
  },
];
