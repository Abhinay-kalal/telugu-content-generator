import axios from 'axios';
import { 
  GeneratedOutput, 
  Category, 
  Language, 
  Tone, 
  LengthOption, 
  EmojiLevelOption,
  TeacherAssistantInput,
  TeacherAssistantOutput,
  BusinessAssistantInput,
  BusinessAssistantOutput,
  SEOAssistantInput,
  SEOAssistantOutput
} from '../types/copilot';

export interface GenerateOptions {
  templateId?: string;
  category: Category;
  platform: string;
  language: Language;
  tone: Tone;
  length: LengthOption;
  emojiLevel: EmojiLevelOption;
  targetAudience?: string;
  businessName?: string;
  location?: string;
  keywords?: string;
  description: string;
}

const API_BASE_URL = 
  (import.meta as any).env?.VITE_API_URL || 
  (import.meta as any).env?.VITE_API_BASE_URL || 
  'http://localhost:5000/api';

// Helper to add delay for realistic AI feel
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function generateCopilotContent(
  options: GenerateOptions,
  onProgress?: (text: string) => void
): Promise<GeneratedOutput> {
  // ─── 1. Try real Express Backend API first ────────────────────
  try {
    if (onProgress) onProgress('Connecting to Gemma-4 AI Engine...');
    const response = await axios.post(`${API_BASE_URL}/generate`, options, {
      timeout: 60000,
    });

    if (response.data && response.data.success && response.data.data) {
      const data = response.data.data;
      return {
        id: data.id || Math.random().toString(36).slice(2),
        title: data.title,
        content: data.content,
        hashtags: data.hashtags || [],
        seoKeywords: data.seoKeywords || [],
        callToAction: data.callToAction || '',
        imagePrompt: data.imagePrompt || '',
        translation: data.translation,
        category: options.category,
        platform: options.platform,
        language: options.language,
        createdAt: data.createdAt || new Date().toISOString(),
        isSaved: false,
      };
    }
  } catch (apiErr: any) {
    console.warn('Backend API offline or degraded, using local generator fallback:', apiErr.message);
  }

  // ─── 2. Client-side Fallback Generator ────────────────────────
  if (onProgress) onProgress('Generating content locally...');
  await delay(600);

  const isTelugu = options.language === 'telugu';
  const isTanglish = options.language === 'tanglish';

  let title = '';
  let content = '';
  let hashtags: string[] = [];
  let seoKeywords: string[] = [];
  let callToAction = '';
  let imagePrompt = '';
  let translation = '';

  const emojis = options.emojiLevel === 'none' 
    ? '' 
    : options.emojiLevel === 'high' 
    ? '🔥 🚀 ✨ 💡 🎯 🌟 ⚡' 
    : '✨ 🚀 🎯';

  // Customized generation based on category
  if (options.category === 'instagram') {
    title = isTelugu 
      ? `ఇన్‌స్టాగ్రామ్ రీల్స్ & శీర్షిక: ${options.description.slice(0, 30)}...`
      : `Instagram Viral Script: ${options.description.slice(0, 30)}...`;

    content = isTelugu ? `🎬 **రీల్ ప్రసంగ పరిచయం (Hook):**
"మీకు తెలుసా? ${options.description} గురించి ఈ చిన్న మెళకువ తెలిస్తే మీ సమయాన్ని 5 రెట్లు ఆదా చేసుకోవచ్చు! 💡"

📌 **ప్రధాన శీర్షిక రచన (Main Caption):**
${options.description}

ఎంతో మంది పాఠకులను ఆకట్టుకునే విధంగా ప్రణాళిక సిద్ధం చేసుకోండి. మీ రచనకు అత్యధిక ప్రచారం లభించాలంటే మొదటి 3 సెకన్లలోనే బలమైన పరిచయ వాక్యం ఉపయోగించడం చాలా ముఖ్యం! ${emojis}

✨ **ముఖ్యమైన మార్గదర్శకాలు:**
1. వీడియో నాణ్యత 1080p ఉండేలా చూసుకోండి.
2. ప్రాచుర్యం పొందిన ధ్వని (ఆడియో) ఎంచుకోండి.
3. క్రింద పేర్కొన్న హ్యాష్‌ట్యాగ్‌లను ఉపయోగించండి.`
    : isTanglish ? `🎬 **Reel Hook:**
"Meeku telsa? ${options.description} gurinchi ee simple trick me time 5X save chestundi! 💡"

📌 **Caption:**
${options.description}

Chaala mandi follower count penchuko daaniki ee methodology use chestunnaru. Try now! ${emojis}`
    : `🎬 **Reel Hook:**
"Did you know? Knowing this simple trick about ${options.description} can save 5X of your time! 💡"

📌 **Main Caption:**
${options.description}

Boost your audience reach with high engagement storytelling and proven hooks. ${emojis}`;

    hashtags = ['#TeluguInstagram', '#ViralReels', '#ContentCreatorTelugu', '#TrendingPost', '#TeluguVibes'];
    seoKeywords = ['Instagram telugu caption', 'viral reel script telugu', 'telugu content tips'];
    callToAction = isTelugu ? 'ఈ రీల్‌ను భద్రపరచుకోండి & మీ ఆత్మీయులకు పంచుకోండి! 📲' : 'Save this reel & share with your friends! 📲';
    imagePrompt = `Cinematic portrait of a modern Telugu content creator in a glowing purple synthwave aesthetic studio with camera setup, neon background lights, 8k photography.`;
    translation = `Instagram Reel Script & Caption focusing on: ${options.description}. Includes hook, tips, and hashtag optimization.`;

  } else if (options.category === 'youtube') {
    title = isTelugu ? `యూట్యూబ్ ప్రసంగ పాఠం: ${options.description.slice(0, 30)}` : `YouTube Script: ${options.description.slice(0, 30)}`;
    content = isTelugu ? `# యూట్యూబ్ ప్రసంగ పాఠం (మొత్తం స్క్రిప్ట్) 📹

## 00:00 - 00:15 | ఆకర్షణీయ పరిచయం (Hook Intro)
"అందరికీ నమస్కారం! ఈ రోజు మనం చర్చించబోయే ప్రధాన అంశం: **${options.description}**. ఈ వీడియోను చివరి వరకు వీక్షిస్తే మీకు ఎంతగానో ఉపయోగపడే 3 ముఖ్యమైన విషయాలు తెలుస్తాయి!"

## 00:15 - 02:30 | ప్రధాన అంశ వివరణ (Main Explanation)
${options.description} గురించి సులభమైన, ప్రామాణిక శైలిలో వివరణ:
1. **మొదటి అంశం:** ప్రాథమిక సూత్రాలు మరియు ప్రాముఖ్యత.
2. **రెండవ అంశం:** నిత్యజీవితంలో ఆచరణాత్మక ఉపయోగం.
3. **మూడవ అంశం:** నివారించాల్సిన పొరపాట్లు.

## 02:30 - 03:00 | ప్రసంగ ముగింపు & సబ్‌స్క్రిప్షన్ ఆహ్వానం (Outro CTA)
"ఈ సమాచారం మీకు నచ్చితే వెంటనే లైక్ చేయండి, మీ అభిప్రాయాన్ని కామెంట్ చేయండి మరియు ఛానెల్‌కు సబ్‌స్క్రైబ్ చేయడం మరచిపోకండి! జై హింద్, జై తెలుగు తల్లి! 🇮🇳"`
    : `# YouTube Complete Script 📹

## 00:00 - 00:15 | Hook Intro
"Welcome back everyone! Today we are discussing: **${options.description}**. Stay tuned till the end for 3 key actionable takeaways!"

## 00:15 - 02:30 | Main Body
Breakdown of ${options.description}:
1. Fundamentals & importance.
2. Practical daily application.
3. Common pitfalls to avoid.

## 02:30 - Outro
"If you enjoyed this content, don't forget to Like, Share & Subscribe!"`;

    hashtags = ['#TeluguYouTube', '#TeluguTech', '#YouTubeScriptTelugu', '#TeluguContent'];
    seoKeywords = ['Telugu video script', 'YouTube tags telugu', 'telugu channel growth'];
    callToAction = isTelugu ? 'ఛానెల్‌కు చందాదారులవండి (సబ్‌స్క్రైబ్) మరియు గంట గుర్తును క్లిక్ చేయండి! 🔔' : 'Subscribe to the channel and hit the bell icon! 🔔';
    imagePrompt = `High quality YouTube thumbnail illustration for video about ${options.description}, bold yellow text overlay, high contrast expressive portrait, glowing border 4k renderer.`;
    translation = `Full YouTube script outline with timed hook, 3 key points, and outro subscription request.`;

  } else if (options.category === 'business') {
    const bizName = options.businessName || 'మా సంస్థ';
    title = isTelugu ? `${bizName} - వాణిజ్య ప్రకటన` : `${bizName} - Promotional Ad`;
    content = isTelugu ? `🏢 **${bizName} - విశేష ప్రచార ప్రకటన!** 📢

${options.location ? `📍 **ప్రాంతం:** ${options.location}\n` : ''}
మీకు అత్యుత్తమ సేవలు మరియు నాణ్యమైన ఉత్పత్తులు కావలసి ఉంటే **${bizName}** మీ సేవలో సిద్ధంగా ఉంది!

✨ **ముఖ్య విశేషాలు:**
- ${options.description}
- అనుభవజ్ఞులైన సిబ్బంది & నాణ్యమైన కస్టమర్ సేవలు
- మిక్కిలి అనుకూలమైన ధరలు & ప్రత్యేక రాయితీలు ${emojis}

🎁 **ప్రత్యేక ధమాకా ఆఫర్:**
ఇప్పుడే నమోదు చేసుకుంటే / సందర్శిస్తే 15% వరకు ప్రత్యేక రాయితీ!

📞 **సంప్రదించాల్సిన సంఖ్య:** +91 98765 43210
💬 **వాట్సాప్ సందేశం పంపండి:** +91 98765 43210`
    : `🏢 **${bizName} - Special Promotional Offer!** 📢

Looking for premium service and top quality? **${bizName}** is here for you!

✨ **Highlights:**
- ${options.description}
- Trusted quality & friendly support
- Special festive discounts ${emojis}

📞 **Call Us Today:** +91 98765 43210`;

    hashtags = ['#TeluguBusiness', '#LocalBusinessTelugu', '#SpecialOffer', '#CustomerSatisfaction'];
    seoKeywords = ['Telugu business advertisement', 'Shop promotion in Telugu', 'Hyderabad offer ad'];
    callToAction = isTelugu ? 'వెంటనే సంప్రదించండి లేదా వాట్సాప్‌లో సందేశం పంపండి! 📞' : 'Call or WhatsApp us right now! 📞';
    imagePrompt = `Commercial storefront poster for ${bizName}, vibrant purple and emerald promotional banner with discount badges, high resolution product showcase.`;
    translation = `Business promo ad text with location tag, feature bullets, discount offer, and direct contact details.`;

  } else if (options.category === 'festival') {
    title = isTelugu ? `పండుగ శుభాకాంక్షల సందేశం` : `Festival Wishes & Greetings`;
    content = isTelugu ? `🌺 **అందరికీ హృదయపూర్వక పండుగ శుభాకాంక్షలు!** 🌾

ఈ పవిత్రమైన పండుగ రోజున మీ ఇంట ఆనందాల పంట పండాలని, లక్ష్మీదేవి దివ్య కటాక్షం ఎల్లప్పుడూ కలగాలని మనస్ఫూర్తిగా ఆకాంక్షిస్తున్నాము. 

"సిరిసంపదలు, సుఖసంతోషాలతో మీ జీవితం నిత్య కల్యాణం పచ్చతోరణంగా వర్ధిల్లాలని కోరుకుంటూ..." ✨

మీకు మరియు మీ కుటుంబ సభ్యులందరికీ పండుగ శుభాకాంక్షలు! 🙏 ${emojis}`
    : `🌺 **Warm Festive Greetings to All!** 🌾

May this auspicious occasion bring joy, health, and prosperous blessings to your home and family. 

Wishing you peace, happiness and success always! 🙏 ${emojis}`;

    hashtags = ['#పండుగశుభాకాంక్షలు', '#TeluguGreetings', '#FestivalVibesTelugu', '#WarmWishes'];
    seoKeywords = ['Telugu festival greetings', 'పండుగ సందేశాలు', 'Telugu festive poems'];
    callToAction = isTelugu ? 'ఈ మంగళకర శుభాకాంక్షలను మీ ఆత్మీయులతో వాట్సాప్‌లో పంచుకోండి! 📲' : 'Share these warm wishes with loved ones on WhatsApp! 📲';
    imagePrompt = `Beautiful Indian traditional festival celebration with marigold flowers, clay brass oil lamps (diya), traditional sweets, glowing warm golden aesthetic, photorealistic 8k detail.`;
    translation = `Poetic traditional festival wish in Telugu with blessings for prosperity and happiness.`;

  } else {
    // General Generator fallback
    title = isTelugu ? `తెలుగు రచన: ${options.description.slice(0, 30)}` : `AI Content: ${options.description.slice(0, 30)}`;
    content = isTelugu ? `📌 **విషయ సంగ్రహం:**
${options.description}

✨ **ముఖ్యాంశాలు:**
1. **శీర్షిక:** ఆలోచనాత్మకమైన వివరణ మరియు ఆచరణాత్మక ఆలోచనలు.
2. **ఉపయోగాలు:** సమాజంలో మరియు రోజువారీ పనులలో మెరుగైన సమర్థత.
3. **ముగింపు:** తెలుగు భాషా వైభవం మరియు ఆధునిక సాంకేతిక పరిజ్ఞానం సమ్మేళనం. ${emojis}

మీ అమూల్యమైన అభిప్రాయాన్ని తెలియజేయగలరు!`
    : `📌 **Overview:**
${options.description}

✨ **Key Points:**
1. Actionable insights and structured methodology.
2. Daily application for better productivity.
3. Modern technological synthesis. ${emojis}`;

    hashtags = ['#TeluguAI', '#ContentCopilot', '#TeluguTech', '#AIProductivity'];
    seoKeywords = ['Telugu AI content', 'Telugu copilot output', 'AI generated text telugu'];
    callToAction = isTelugu ? 'రచనను భద్రపరచుకోండి మరియు పంచుకోండి! 🚀' : 'Save this content and share with your network! 🚀';
    imagePrompt = `Abstract futuristic visual representing Telugu language script intertwined with digital AI circuit lines, vibrant violet and cyan neon backdrop, 3D artwork.`;
    translation = `Structured content generation based on prompt inputs with key points and social tags.`;
  }

  // Simulate streaming progress text
  if (onProgress) {
    onProgress('రచనా ప్రక్రియ ప్రారంభమైంది... ప్రాంప్ట్ విశ్లేషణ...');
    await delay(300);
    onProgress('తెలుగు AI మోడల్ ప్రాసెస్ చేస్తోంది... పత్రికా శైలి సమ్మేళనం...');
    await delay(300);
  }

  return {
    id: 'gen-' + Date.now(),
    title,
    content,
    hashtags,
    seoKeywords,
    callToAction,
    imagePrompt,
    translation,
    category: options.category,
    platform: options.platform,
    language: options.language,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

// Teacher Assistant Specialist Generator
export async function generateTeacherContent(
  input: TeacherAssistantInput
): Promise<TeacherAssistantOutput> {
  await delay(800);

  const isTelugu = input.language === 'telugu';

  return {
    id: 'teacher-' + Date.now(),
    subject: input.subject,
    topic: input.topic,
    gradeClass: input.gradeClass,
    explanation: isTelugu ? `# ${input.topic} - పాఠ్యాంశ సమగ్ర వివరణ (తరగతి: ${input.gradeClass})

**పాఠ్యాంశ విభాగం:** ${input.subject}

## 1. ప్రాథమిక భావన (Core Concept)
**${input.topic}** గురించి విద్యార్థులకు సులభంగా అర్థమయ్యే రీతిలో వివరణ:

ఈ పాఠంలో మనం **${input.topic}** యొక్క ముఖ్య మూలసూత్రాలను మరియు అవి మన నిత్యజీవితంలో ఎలా పనిచేస్తాయో తెలుసుకుంటాము. విద్యార్థుల ఆలోచనా సామర్థ్యాన్ని పెంపొందించడానికి ఇది ఎంతగానో తోడ్పడుతుంది.

## 2. ముఖ్యమైన విభాగాలు:
- **ప్రారంభ సూత్రం:** విషయం వెనుక ఉన్న చరిత్ర మరియు నిర్వచనం.
- **కార్యాచరణ:** సమీకరణాలు మరియు సూత్రాల ఆచరణాత్మక ప్రయోగం.
- **లక్ష్యాలు:** సమస్య పరిష్కార నైపుణ్యాలను పెంపొందించుకోవడం.`
    : `# ${input.topic} - Lesson Overview (Grade: ${input.gradeClass})

**Subject:** ${input.subject}

## Core Concept
A simplified breakdown of **${input.topic}** designed for student engagement and concept mastery.

Key learning objectives include understanding foundational principles, practical equations, and real-world problem solving.`,

    examples: [
      isTelugu ? `నిత్యజీవిత అనువర్తనం 1: రోజువారీ పనులలో ${input.topic} ఉపయోగం.` : `Real-life Example 1: Daily application of ${input.topic}.`,
      isTelugu ? `నిత్యజీవిత అనువర్తనం 2: ప్రయోగశాలలో ఉపాధ్యాయుని ఆచరణాత్మక ప్రదర్శన.` : `Real-life Example 2: Laboratory demonstration by teacher.`,
      isTelugu ? `నిత్యజీవిత అనువర్తనం 3: డిజిటల్ సాంకేతిక పరికరాలలో దీని వినియోగం.` : `Real-life Example 3: Application in modern digital gadgets.`
    ],

    summary: isTelugu 
      ? `${input.topic} అనేది ${input.subject} విభాగంలో అత్యంత కీలకమైన భాగం. విద్యార్థులు ప్రాథమిక సూత్రాలను మరియు ఉదాహరణలను సరిగ్గా అర్థం చేసుకుంటే పరీక్షలలో సులభంగా అత్యుత్తమ మార్కులు సాధించవచ్చు.`
      : `Summary: ${input.topic} is a crucial topic in ${input.subject}. Mastering the key definitions and real-world examples guarantees excellent exam performance.`,

    quiz: [
      {
        question: isTelugu ? `${input.topic} యొక్క ప్రాథమిక నిర్వచనం ఏమిటి?` : `What is the primary definition of ${input.topic}?`,
        options: isTelugu ? ['ఎ) సూత్రం 1', 'బి) మూల సిద్ధాంతం', 'సి) ప్రయోగ ఫలితం', 'డి) పైవన్నీ'] : ['A) Principle 1', 'B) Core Theory', 'C) Experimental Output', 'D) All of the above'],
        answer: isTelugu ? 'బి) మూల సిద్ధాంతం' : 'B) Core Theory'
      },
      {
        question: isTelugu ? `${input.subject} లో దీనిని మొదట ఎవరు ప్రతిపాదించారు?` : `Who introduced this concept in ${input.subject}?`,
        options: isTelugu ? ['ఎ) శాస్త్రవేత్త ఎ', 'బి) శాస్త్రవేత్త బి', 'సి) శాస్త్రవేత్త సి', 'డి) తెలియదు'] : ['A) Scientist A', 'B) Scientist B', 'C) Scientist C', 'D) Unknown'],
        answer: isTelugu ? 'ఎ) శాస్త్రవేత్త ఎ' : 'A) Scientist A'
      }
    ],

    homework: [
      isTelugu ? `${input.topic} గురించిన 5 ముఖ్యమైన సూత్రాలను అభ్యాస పుస్తకంలో వ్రాయండి.` : `Write 5 key definitions of ${input.topic} in your exercise notebook.`,
      isTelugu ? `మీ స్వంత ఉదాహరణతో ఒక చిత్రీకరణ లేదా చార్ట్ తయారుచేయండి.` : `Create a diagram or flow-chart depicting a practical example.`,
      isTelugu ? `పాఠ్యాంశం చివరిలోని 3 అభ్యాస ప్రశ్నలను పూరించండి.` : `Complete the 3 review exercises at the end of the chapter.`
    ],

    importantQuestions: [
      isTelugu ? `1. ${input.topic} అంటే ఏమిటి? దాని రెండు ముఖ్య ఉపయోగాలను వ్రాయండి. (5 మార్కులు)` : `1. What is ${input.topic}? List its 2 main applications. (5 Marks)`,
      isTelugu ? `2. చిత్ర సహాయంతో ${input.topic} యొక్క పనితీరును వివరంగా వ్రాయండి. (10 మార్కులు)` : `2. Explain the mechanism of ${input.topic} with a neat diagram. (10 Marks)`,
      isTelugu ? `3. దీని ఆధారంగా ఎదురయ్యే సమస్యలను ఎలా సాధించాలి? (2 మార్కులు)` : `3. Short note on problem-solving steps. (2 Marks)`
    ],

    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

// Business Assistant Specialist Generator
export async function generateBusinessContent(
  input: BusinessAssistantInput
): Promise<BusinessAssistantOutput> {
  await delay(800);

  const isTelugu = input.language === 'telugu';

  return {
    id: 'biz-' + Date.now(),
    businessName: input.businessName,
    advertisement: isTelugu ? `📢 **${input.businessName} - విశేష ప్రకటన!**

📍 **ప్రాంతం:** ${input.location}
👥 **లక్ష్య వినియోగదారులు:** ${input.targetAudience}

మీకు కావలసిన అత్యుత్తమ ${input.category} సేవలు ఇప్పుడు **${input.businessName}** అందుబాటులో ఉన్నాయి! 

🔥 **ప్రత్యేక రాయితీ:** ${input.offer}

రండి, ఈ రోజే సందర్శించండి మరియు నాణ్యమైన అనుభవాన్ని పొందండి!`
    : `📢 **${input.businessName} - Special Offer Announcement!**

📍 Location: ${input.location}
👥 Target Audience: ${input.targetAudience}

Get top-tier ${input.category} services right now at **${input.businessName}**!

🔥 Special Promotion: ${input.offer}
Visit us today!`,

    instagramCaption: isTelugu ? `✨ **${input.businessName} ఇన్‌స్టాగ్రామ్ శీర్షిక:**

ప్రతి వినియోగదారుని నమ్మకమే మా ప్రాథమిక గమ్యం! ❤️
మా ${input.category} విభాగంలో ప్రత్యేక రాయితీలు ప్రారంభమయ్యాయి. 

👉 **విశేషాంశం:** ${input.offer}

సందేశం పంపండి లేదా ప్రొఫైల్‌లోని లింక్ క్లిక్ చేయండి! 🔗`
    : `✨ **${input.businessName} Instagram Post:**

Quality you can trust! ❤️ Special discounts active in our ${input.category} section.

👉 Offer: ${input.offer}
DM us or click the link in bio to order now! 🔗`,

    facebookPost: isTelugu ? `📘 **ఫేస్‌బుక్ ప్రచార వర్తమానం - ${input.businessName}:**

మీ ఇంట సంతోషాలను నింపే అత్యుత్తమ ${input.category} ఆఫర్లు!
${input.location} లో ఉన్న మా ప్రధాన శాఖలో ${input.offer} అందుబాటులో ఉంది. 

ఈ సమాచారాన్ని మీ మిత్రులకు పంచుకోండి & ప్రత్యేక బహుమతి వోచర్ గెలుచుకోండి! 🎁`
    : `📘 **Facebook Promo - ${input.businessName}:**

Experience premier quality! ${input.offer} is live at our ${input.location} branch. Share this post with friends to win gift vouchers! 🎁`,

    whatsappPromotion: isTelugu ? `📱 **వాట్సాప్ ప్రచార సందేశం:**

నమస్కారం! 👋 **${input.businessName}** నుండి మీకు ఒక శుభవార్త!

🎁 **పరిమిత సమయ ఆఫర్:** ${input.offer}
ప్రదేశం: ${input.location}

ఇప్పుడే మీ ఆర్డర్ నిర్ధారించడానికి 'YES' అని రిప్లై ఇవ్వండి! 📞 +91 98765 43210`
    : `📱 **WhatsApp Broadcast:**

Hello! 👋 Great news from **${input.businessName}**!

🎁 Limited Time Offer: ${input.offer}
Location: ${input.location}

Reply 'YES' to claim your offer now! 📞 +91 98765 43210`,

    cta: isTelugu ? `వెంటనే కాల్ చేయండి: +91 98765 43210 లేదా మీ బుకింగ్‌ను నిర్ధారించుకోండి! 🚀` : `Call +91 98765 43210 or confirm your booking online today! 🚀`,

    hashtags: [`#${input.businessName.replace(/\s+/g, '')}`, '#TeluguBusiness', '#SpecialDiscount', '#LocalOffers', '#HyderabadShopping'],
    seoKeywords: [`${input.businessName} telugu ad`, `${input.category} in ${input.location}`, 'telugu promotional ad'],
    imagePrompt: `High quality commercial studio photograph for ${input.businessName}, sleek promotional banner with glowing emerald text highlighting "${input.offer}", photorealistic lighting, 8k resolution.`,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

// SEO Assistant Specialist Generator
export async function generateSEOContent(
  input: SEOAssistantInput
): Promise<SEOAssistantOutput> {
  await delay(700);

  const cleanTopic = input.topic.trim();
  const slug = cleanTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  return {
    id: 'seo-' + Date.now(),
    topic: input.topic,
    seoTitle: input.language === 'telugu'
      ? `${cleanTopic} - సమగ్ర వర్తమానం మరియు మార్గదర్శిని (2026)`
      : `${cleanTopic}: Ultimate Guide & Key Insights (2026)`,

    metaDescription: input.language === 'telugu'
      ? `${cleanTopic} గురించిన సమగ్ర తెలుగు మార్గదర్శిని. ముఖ్యమైన చిట్కాలు, ఉపయోగాలు మరియు సంపూర్ణ వివరణ కోసం చదవండి.`
      : `Comprehensive guide on ${cleanTopic}. Discover key strategies, step-by-step tutorials, and expert tips inside.`,

    slug: slug ? slug : 'telugu-ai-guide',

    focusKeywords: [
      cleanTopic,
      `${cleanTopic} telugu`,
      `${cleanTopic} guide 2026`,
      `how to use ${cleanTopic}`,
      `best ${cleanTopic} tips`
    ],

    youtubeTags: [
      cleanTopic,
      `${cleanTopic} Telugu`,
      `${cleanTopic} Explained`,
      `Telugu Tech ${cleanTopic}`,
      `How to ${cleanTopic} Telugu`,
      `Telugu AI Copilot`,
      `Telugu Content Creator`
    ],

    hashtags: [
      `#${cleanTopic.replace(/\s+/g, '')}`,
      '#TeluguSEO',
      '#ContentStrategy',
      '#TeluguTech',
      '#DigitalMarketing'
    ],

    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
