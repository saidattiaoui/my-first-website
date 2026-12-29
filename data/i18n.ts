import type { Lang } from "./site";

export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  tag: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface IndustryItem {
  title: string;
  description: string;
  chips: readonly string[];
}

export interface SiteStrings {
  brand: string;
  seoTitle: string;
  seoDesc: string;
  skip: string;
  menu: string;
  themeLabel: string;
  langSwitch: string;
  langSwitchLabel: string;
  nav: readonly NavItem[];
  navCta: string;

  heroBadge: string;
  heroT1: string;
  heroHl1: string;
  heroHl2: string;
  heroDesc: string;
  heroCta1: string;
  heroCta2: string;
  heroImgAlt: string;
  platforms: string;
  platformList: readonly string[];
  kpis: readonly (readonly [string, string])[];

  simTag: string;
  simTitle: string;
  simDesc: string;
  simBudget: string;
  simRevenue: string;
  simEff: string;
  simEffVal: string;
  simCac: string;
  simCacVal: string;
  simNote: string;

  trust: string;
  clientAlt: string;

  svcBadge: string;
  svcTitle: string;
  svcDesc: string;
  svc: readonly ServiceItem[];

  workBadge: string;
  workTitle: string;
  workDesc: string;
  workView: string;
  workEmpty: string;

  pjBack: string;
  pjGalleryLabel: string;
  pjImagesWord: string;
  pjZoomHint: string;
  pjPrev: string;
  pjNext: string;
  pjClose: string;
  pjPrevImg: string;
  pjNextImg: string;
  pjZoomIn: string;
  pjZoomOut: string;
  pjOpenExternal: string;
  pjCtaTitle: string;
  pjCtaDesc: string;
  pjCtaBtn: string;
  pjSeoDescPrefix: string;

  blogBadge: string;
  blogTitle: string;
  blogDesc: string;
  blogAll: string;
  blogEmpty: string;

  procBadge: string;
  procTitle: string;
  procDesc: string;
  procCta: string;
  proc: readonly StepItem[];

  whyBadge: string;
  whyTitle: string;
  whyDesc: string;
  why: readonly StepItem[];

  indBadge: string;
  indTitle: string;
  indDesc: string;
  ind: readonly IndustryItem[];

  aboutBadge: string;
  aboutTitle: string;
  aboutImgAlt: string;
  aboutP: readonly string[];
  est: string;
  stats: readonly (readonly [string, string])[];
  rosterN: string;
  rosterT: string;
  rosterCta: string;

  ctaBadge: string;
  ctaTitle: string;
  ctaDesc: string;
  cta1: string;
  cta2: string;

  fAbout: string;
  fH1: string;
  fL1: readonly string[];
  fH2: string;
  fL2: readonly string[];
  fH3: string;
  fL3: readonly string[];
  fH4: string;
  rights: string;
  top: string;

  nfTitle: string;
  nfText: string;
  backHome: string;
  readMore: string;
  noPosts: string;
}

export const STRINGS: Record<Lang, SiteStrings> = {
  en: {
    brand: "Adfy Media",
    seoTitle:
      "Adfy Media — Performance-Driven Digital Growth Agency | Morocco & GCC",
    seoDesc:
      "Adfy Media engineers high-ROAS advertising campaigns, high-converting creative content and e-commerce conversion systems across Morocco and the GCC. We turn ad spend into measurable growth.",
    skip: "Skip to content",
    menu: "Menu",
    themeLabel: "Toggle light / dark mode",
    langSwitch: "العربية",
    langSwitchLabel: "Switch to Arabic",
    nav: [
      { id: "services", label: "Services" },
      { id: "work", label: "Our Work" },
      { id: "process", label: "Process" },
      { id: "industries", label: "Industries" },
      { id: "about", label: "About" },
      { id: "contact", label: "Contact" },
    ],
    navCta: "Let’s grow your business",

    heroBadge: "Performance-driven digital growth agency — 2026",
    heroT1: "We turn your ad spend into",
    heroHl1: "exceptional,",
    heroHl2: "measurable growth.",
    heroDesc:
      "We build precision-driven marketing campaigns, create high-converting ad content and use advanced data analytics to maximize your return on ad spend (ROAS) and accelerate sustainable growth.",
    heroCta1: "Talk to a growth expert",
    heroCta2: "Explore our work",
    heroImgAlt:
      "Futuristic 3D visual of the Adfy Media logo mark glowing in green",
    platforms: "Verified ad platforms",
    platformList: [
      "Google Partner",
      "Meta Business",
      "TikTok Ads",
      "Snapchat Ads",
    ],
    kpis: [
      ["+340%", "Average client sales growth"],
      ["100+", "Brands scaled successfully"],
      ["4.8x", "Peak campaign efficiency (ROAS)"],
    ],

    simTag: "Conversion simulator",
    simTitle: "Estimate your growth uplift",
    simDesc:
      "Drag to set your monthly ad budget and see the projected revenue with Adfy Media.",
    simBudget: "Monthly ad budget",
    simRevenue: "Projected revenue",
    simEff: "Target efficiency",
    simEffVal: "4.8x ROAS",
    simCac: "Acquisition cost",
    simCacVal: "-38% CAC",
    simNote:
      "Illustrative estimate based on our average results — not a guarantee.",

    trust: "Trusted by ambitious brands across Morocco & the GCC",
    clientAlt: "Client logo",

    svcBadge: "Our expertise",
    svcTitle: "Advertising alone isn’t enough to grow.",
    svcDesc:
      "Successful advertising needs compelling creative and a seamless customer experience. We build complete growth ecosystems that cover the entire marketing funnel, not just isolated campaigns.",
    svc: [
      {
        tag: "Performance",
        title: "Digital advertising & profitable reach",
        description:
          "We plan, launch and optimize data-driven campaigns to maximize ROAS and cut customer acquisition cost (CAC) across Meta, Google, TikTok and Snapchat.",
        metricValue: "4.82x",
        metricLabel: "ROAS",
      },
      {
        tag: "CRO",
        title: "E-commerce stores & conversion optimization",
        description:
          "We design seamless buying journeys that raise average order value and improve checkout completion, on ultra-fast custom builds.",
        metricValue: "+42%",
        metricLabel: "AOV",
      },
      {
        tag: "Brand",
        title: "Visual identity & creative design",
        description:
          "We build distinctive visual languages that signal professionalism, earn trust and make your brand unforgettable.",
        metricValue: "100+",
        metricLabel: "Brands",
      },
      {
        tag: "UGC & Motion",
        title: "High-converting video & ad content",
        description:
          "Short-form ads, UGC-style creatives and motion graphics built for TikTok, Instagram and Snapchat to stop the scroll and trigger action.",
        metricValue: "1.8M+",
        metricLabel: "Impressions",
      },
      {
        tag: "Automation",
        title: "AI-powered automation",
        description:
          "Smart automation for customer replies, order management and workflows — from ad lead to instant WhatsApp booking — saving dozens of hours every week.",
        metricValue: "24/7",
        metricLabel: "Instant replies",
      },
      {
        tag: "Social",
        title: "Social media management & growth strategy",
        description:
          "We grow a strong digital presence and real audience relationships through strategic content and smart funnels that turn followers into loyal customers.",
        metricValue: "28.5%",
        metricLabel: "Engagement",
      },
    ],

    workBadge: "Our work",
    workTitle: "Where creative ideas become measurable results.",
    workDesc:
      "Selected brand identities, ad campaigns and e-commerce experiences we built for ambitious clients.",
    workView: "View project",
    workEmpty:
      "No projects yet. Add them from data/projects.ts.",

    pjBack: "Back to projects",
    pjGalleryLabel: "Project gallery",
    pjImagesWord: "images",
    pjZoomHint: "Click any image to zoom in",
    pjPrev: "Previous project",
    pjNext: "Next project",
    pjClose: "Close",
    pjPrevImg: "Previous image",
    pjNextImg: "Next image",
    pjZoomIn: "Zoom in",
    pjZoomOut: "Zoom out",
    pjOpenExternal: "Visit live project",
    pjCtaTitle: "Want results like this for your brand?",
    pjCtaDesc:
      "Talk to our growth team and let’s plan your next winning campaign.",
    pjCtaBtn: "Start your project",
    pjSeoDescPrefix: "Complete visual showcase for",

    blogBadge: "Insights",
    blogTitle: "Growth ideas, tested in the field.",
    blogDesc:
      "Practical articles on performance marketing, creative content and e-commerce growth.",
    blogAll: "View all articles",
    blogEmpty: "No articles yet.",

    procBadge: "How we work",
    procTitle: "A precise process. Exceptional results.",
    procDesc:
      "We remove guesswork and give every decision a measurable value, turning your ad budget from an expense into a scalable, profitable investment.",
    procCta: "Book a strategy session",
    proc: [
      {
        title: "Digital audit & market research",
        description:
          "An in-depth discovery session to analyze competitors, your audience’s behavior and your product’s competitive edge.",
      },
      {
        title: "Conversion funnel engineering",
        description:
          "A complete advertising strategy: persuasive hooks, estimated budgets and platform launch plans.",
      },
      {
        title: "High-quality creative execution",
        description:
          "Compelling ad copy, engaging video and high-performance landing pages.",
      },
      {
        title: "Optimization & scaling",
        description:
          "Daily monitoring, continuous A/B testing and budget shifts toward the most profitable campaigns.",
      },
    ],

    whyBadge: "Why Adfy Media",
    whyTitle: "We focus on what actually drives profit.",
    whyDesc:
      "Attention means nothing if it doesn’t turn into sales. We combine strategic messaging, creative design and data-driven funnels so every marketing investment is measurable and profitable.",
    why: [
      {
        title: "Complete transparency",
        description:
          "No confusing reports or jargon. Live dashboards show every dirham or riyal spent and the return it delivers.",
      },
      {
        title: "Data-driven decisions",
        description:
          "We don’t rely on assumptions or luck. Every campaign is A/B tested to understand real consumer behavior.",
      },
      {
        title: "ROAS-first approach",
        description:
          "Likes and views don’t pay the bills. Our success metrics are orders, bookings and real profitability.",
      },
      {
        title: "Long-term partnership",
        description:
          "We’re more than an agency executing tasks — we become an extension of your marketing team.",
      },
    ],

    indBadge: "Industries we serve",
    indTitle: "Strategies built for your market. Never generic templates.",
    indDesc:
      "We help ambitious brands grow across Morocco and the GCC. We adapt messaging, ad angles and creative to each market’s culture and consumer behavior.",
    ind: [
      {
        title: "E-commerce & retail",
        description:
          "Optimizing the journey from the first ad impression to checkout and repeat purchase, multiplying basket value and loyalty.",
        chips: ["Morocco", "Saudi Arabia", "UAE"],
      },
      {
        title: "Medical & healthcare",
        description:
          "Professional campaigns that showcase clinical expertise and build trust, with direct booking funnels that fill appointment books.",
        chips: ["Clinics", "Aesthetic centers", "Direct booking"],
      },
      {
        title: "F&B & hospitality",
        description:
          "Appetizing visuals and cinematic coverage that put your venue on everyone’s lips, plus seasonal offers that lift bookings and direct orders.",
        chips: ["Fine dining", "Viral coverage", "Seasonal hooks"],
      },
      {
        title: "Real estate & luxury",
        description:
          "Precise targeting of high-net-worth investors and buyers, attracting serious leads ready for private viewings and investment.",
        chips: ["HNW investors", "Luxury towers", "Gulf market"],
      },
      {
        title: "EdTech & academies",
        description:
          "Highlighting the value of your courses with persuasive landing experiences that drive enrollment and program subscriptions.",
        chips: ["Academies", "Enrollment funnel", "Webinars"],
      },
      {
        title: "B2B & SaaS",
        description:
          "Turning complex technical products into clear value propositions that reach decision-makers through LinkedIn and Google Search.",
        chips: ["Decision makers", "LinkedIn funnel", "SaaS demos"],
      },
    ],

    aboutBadge: "Who we are",
    aboutTitle: "We don’t sell empty promises.",
    aboutImgAlt: "The Adfy Media team member working at the agency office",
    aboutP: [
      "Adfy Media was founded on one principle: effective digital marketing must translate into measurable financial growth, not just visual excitement.",
      "For more than six years we’ve built campaigns that generated millions of views and sales for brands across Morocco and the Gulf.",
      "Our team brings together performance-marketing strategists, ad content creators and AI automation specialists.",
    ],
    est: "Est. 2018",
    stats: [
      ["+6", "Years of experience"],
      ["+100", "Brands that multiplied profitability"],
      ["98%", "Client satisfaction & renewal"],
      ["+380%", "Average ad ROAS achieved"],
    ],
    rosterN: "87",
    rosterT:
      "Active clients managing their ad budgets and growth strategies with us across Morocco and the GCC.",
    rosterCta: "Join our roster",

    ctaBadge: "Now accepting new projects this quarter",
    ctaTitle: "Have a great product? Let’s make it everyone’s talk.",
    ctaDesc:
      "Book a free 30-minute strategy consultation. We’ll analyze your current campaigns, uncover untapped growth opportunities and draft a clear action plan to take your business to the next level.",
    cta1: "Book your free consultation",
    cta2: "Chat on WhatsApp",

    fAbout:
      "International digital growth agency engineering high-ROAS marketing funnels, viral ad content and intelligent automation across Morocco and the GCC.",
    fH1: "Core services",
    fL1: [
      "Performance marketing",
      "E-commerce CRO",
      "Brand identity design",
      "Viral UGC & video",
    ],
    fH2: "Agency",
    fL2: ["About Adfy Media", "Our methodology", "Why choose us", "Our work"],
    fH3: "Regional markets",
    fL3: ["Morocco (HQ)", "Saudi Arabia (KSA)", "United Arab Emirates"],
    fH4: "Direct contact",
    rights: "All rights reserved.",
    top: "Back to top",

    nfTitle: "Page not found",
    nfText: "The page you’re looking for doesn’t exist or has been moved.",
    backHome: "Back to home",
    readMore: "Read more",
    noPosts: "Nothing here yet.",
  },

  ar: {
    brand: "أدفي ميديا",
    seoTitle:
      "أدفي ميديا | Adfy Media — وكالة نمو رقمي قائمة على الأداء في المغرب والخليج",
    seoDesc:
      "أدفي ميديا وكالة تسويق رقمي تبني حملات إعلانية عالية العائد (ROAS) ومحتوى إبداعياً عالي التحويل ومتاجر إلكترونية محسّنة في المغرب ودول الخليج. نحوّل إنفاقك الإعلاني إلى نمو قابل للقياس.",
    skip: "انتقل إلى المحتوى",
    menu: "القائمة",
    themeLabel: "تبديل الوضع الليلي / النهاري",
    langSwitch: "English",
    langSwitchLabel: "التبديل إلى الإنجليزية",
    nav: [
      { id: "services", label: "خدماتنا" },
      { id: "work", label: "أعمالنا" },
      { id: "process", label: "منهجيتنا" },
      { id: "industries", label: "القطاعات" },
      { id: "about", label: "من نحن" },
      { id: "contact", label: "تواصل معنا" },
    ],
    navCta: "لنُنمِّ مشروعك",

    heroBadge: "وكالة نمو رقمي قائمة على الأداء — 2026",
    heroT1: "نحوّل ميزانيتك الإعلانية إلى",
    heroHl1: "نموٍّ استثنائي",
    heroHl2: "قابل للقياس.",
    heroDesc:
      "نخطّط حملات تسويقية دقيقة، ونصنع محتوى إعلانياً عالي التحويل، ونحلّل البيانات بعناية لنرفع عائدك على الإنفاق الإعلاني (ROAS) ونبني لأعمالك نمواً مستداماً.",
    heroCta1: "تحدّث مع خبير نمو",
    heroCta2: "استكشف أعمالنا",
    heroImgAlt:
      "تصميم ثلاثي الأبعاد مستقبلي لشعار أدفي ميديا بإضاءة خضراء متوهجة",
    platforms: "منصات إعلانية معتمدة",
    platformList: [
      "Google Partner",
      "Meta Business",
      "TikTok Ads",
      "Snapchat Ads",
    ],
    kpis: [
      ["+340%", "متوسط نمو مبيعات عملائنا"],
      ["100+", "علامة تجارية نجحت معنا"],
      ["4.8x", "ذروة كفاءة الحملات (ROAS)"],
    ],

    simTag: "محاكي التحويل",
    simTitle: "قدّر نموّ أعمالك",
    simDesc:
      "حرّك المؤشر لتحديد ميزانيتك الإعلانية الشهرية، وشاهد الإيرادات المتوقعة مع أدفي ميديا.",
    simBudget: "الميزانية الإعلانية الشهرية",
    simRevenue: "الإيرادات المتوقعة",
    simEff: "الكفاءة المستهدفة",
    simEffVal: "4.8x ROAS",
    simCac: "تكلفة اكتساب العميل",
    simCacVal: "-38% CAC",
    simNote: "تقدير توضيحي مبني على متوسط نتائجنا، وليس ضماناً.",

    trust: "علامات طموحة تثق بنا في المغرب ودول الخليج",
    clientAlt: "شعار عميل",

    svcBadge: "خبرتنا",
    svcTitle: "الإعلان وحده لا يكفي للنمو.",
    svcDesc:
      "الإعلان الناجح يحتاج إلى محتوى مقنع وتجربة عميل سلسة. لذلك نبني منظومة نمو متكاملة تغطي مسار التسويق بالكامل، لا مجرد حملات إعلانية منفصلة.",
    svc: [
      {
        tag: "الأداء",
        title: "الإعلانات الرقمية والوصول المربح للجمهور",
        description:
          "نخطّط حملات إعلانية مبنية على البيانات ونُطلقها ونحسّنها لرفع العائد على الإنفاق (ROAS) وخفض تكلفة اكتساب العميل (CAC) عبر ميتا وجوجل وتيك توك وسناب شات.",
        metricValue: "4.82x",
        metricLabel: "ROAS",
      },
      {
        tag: "التحويل",
        title: "المتاجر الإلكترونية وتحسين معدل التحويل",
        description:
          "نصمّم رحلات شراء سلسة ترفع متوسط قيمة الطلب وتزيد إتمام عمليات الدفع، على منصات مخصّصة فائقة السرعة.",
        metricValue: "+42%",
        metricLabel: "قيمة الطلب",
      },
      {
        tag: "العلامة",
        title: "الهوية البصرية والتصميم الإبداعي",
        description:
          "نبتكر لغة بصرية مميّزة تعكس الاحترافية وتبني الثقة وتجعل علامتك راسخة في ذاكرة عملائك.",
        metricValue: "100+",
        metricLabel: "علامة",
      },
      {
        tag: "فيديو ورسوم",
        title: "المحتوى الإعلاني والفيديو عالي التحويل",
        description:
          "إعلانات قصيرة ومحتوى بأسلوب UGC ورسوم متحركة مصمّمة لتيك توك وإنستغرام وسناب شات، لتوقف التمرير وتدفع إلى اتخاذ الإجراء.",
        metricValue: "1.8M+",
        metricLabel: "ظهور",
      },
      {
        tag: "الأتمتة",
        title: "حلول الأتمتة بالذكاء الاصطناعي",
        description:
          "أنظمة أتمتة ذكية للرد على العملاء وإدارة الطلبات وسير العمل، من الإعلان إلى الحجز الفوري عبر واتساب، لتوفير عشرات الساعات أسبوعياً.",
        metricValue: "24/7",
        metricLabel: "ردود فورية",
      },
      {
        tag: "التواصل",
        title: "إدارة وسائل التواصل واستراتيجية النمو",
        description:
          "نبني حضوراً رقمياً قوياً وعلاقات حقيقية مع الجمهور عبر محتوى استراتيجي ومسارات تسويقية ذكية تحوّل المتابعين إلى عملاء أوفياء.",
        metricValue: "28.5%",
        metricLabel: "تفاعل",
      },
    ],

    workBadge: "أعمالنا",
    workTitle: "حيث تتحوّل الأفكار الإبداعية إلى نتائج ملموسة.",
    workDesc:
      "نماذج مختارة من الهويات البصرية والحملات الإعلانية وتجارب المتاجر الإلكترونية التي أنجزناها لعملائنا الطموحين.",
    workView: "عرض المشروع",
    workEmpty: "لا توجد مشاريع بعد.",

    pjBack: "العودة إلى الأعمال",
    pjGalleryLabel: "معرض صور المشروع",
    pjImagesWord: "صور",
    pjZoomHint: "اضغط على أي صورة للتكبير والعرض الكامل",
    pjPrev: "المشروع السابق",
    pjNext: "المشروع التالي",
    pjClose: "إغلاق",
    pjPrevImg: "الصورة السابقة",
    pjNextImg: "الصورة التالية",
    pjZoomIn: "تكبير",
    pjZoomOut: "تصغير",
    pjOpenExternal: "زيارة رابط المشروع",
    pjCtaTitle: "هل تريد نتائج مماثلة لعلامتك؟",
    pjCtaDesc:
      "تحدّث مع فريق النمو لدينا لنخطّط لحملتك الناجحة القادمة.",
    pjCtaBtn: "ابدأ مشروعك الآن",
    pjSeoDescPrefix: "معرض الصور الكامل لمشروع",

    blogBadge: "المدوّنة",
    blogTitle: "أفكار نمو مجرَّبة على أرض الواقع.",
    blogDesc:
      "مقالات عملية في التسويق بالأداء والمحتوى الإبداعي ونمو المتاجر الإلكترونية.",
    blogAll: "عرض كل المقالات",
    blogEmpty: "لا توجد مقالات بعد.",

    procBadge: "كيف نعمل",
    procTitle: "عملية دقيقة. نتائج استثنائية.",
    procDesc:
      "نُلغي التخمين ونمنح كل قرار قيمة قابلة للقياس، فتتحوّل ميزانيتك الإعلانية من تكلفة إلى استثمار مربح قابل للتوسّع.",
    procCta: "احجز جلسة استراتيجية",
    proc: [
      {
        title: "التدقيق الرقمي ودراسة السوق",
        description:
          "جلسة اكتشاف معمّقة نحلّل فيها المنافسين وسلوك جمهورك ومزايا منتجك التنافسية.",
      },
      {
        title: "هندسة مسار التحويل",
        description:
          "استراتيجية إعلانية متكاملة تشمل الأفكار الجاذبة والميزانيات التقديرية وخطط الإطلاق على المنصات.",
      },
      {
        title: "تنفيذ إبداعي عالي الجودة",
        description:
          "نكتب نصوصاً إعلانية مقنعة، وننتج فيديوهات جذابة، ونصمّم صفحات هبوط عالية الأداء.",
      },
      {
        title: "التحسين المستمر والتوسّع",
        description:
          "نراقب الأداء يومياً، ونجري اختبارات A/B متواصلة، ونعيد توجيه الميزانية إلى الحملات الأكثر ربحية.",
      },
    ],

    whyBadge: "لماذا أدفي ميديا",
    whyTitle: "نركّز على ما يحقق الأرباح فعلاً.",
    whyDesc:
      "الانتباه وحده لا قيمة له إن لم يتحوّل إلى مبيعات. نجمع بين الرسالة الاستراتيجية والتصميم الإبداعي ومسارات التحويل المبنية على البيانات، ليصبح كل استثمار تسويقي قابلاً للقياس ومربحاً.",
    why: [
      {
        title: "شفافية كاملة",
        description:
          "لا تقارير معقّدة ولا مصطلحات مبهمة. لوحات متابعة مباشرة توضّح كل درهم أو ريال يُنفق والعائد الذي يحقّقه.",
      },
      {
        title: "قرارات مبنية على البيانات",
        description:
          "لا نعتمد على الافتراضات أو الحظ. تخضع كل حملة لاختبارات A/B صارمة لفهم سلوك المستهلك الحقيقي.",
      },
      {
        title: "نهج العائد أولاً",
        description:
          "الإعجابات والمشاهدات لا تسدّد الفواتير. مؤشرات نجاحنا هي الطلبات والحجوزات والربحية الفعلية.",
      },
      {
        title: "شراكة طويلة الأمد",
        description:
          "نحن أكثر من وكالة تنفّذ المهام؛ نصبح امتداداً لفريقك التسويقي لتحقيق نمو مستدام.",
      },
    ],

    indBadge: "القطاعات التي نخدمها",
    indTitle: "استراتيجيات مصمّمة لسوقك، لا قوالب جاهزة.",
    indDesc:
      "نساعد العلامات الطموحة على النمو في المغرب وأسواق الخليج، ونكيّف الرسالة وزوايا الإعلان والمحتوى مع ثقافة كل سوق وسلوك مستهلكيه.",
    ind: [
      {
        title: "التجارة الإلكترونية والتجزئة",
        description:
          "نحسّن تجربة العميل من أول ظهور للإعلان حتى الدفع وإعادة الشراء، لنضاعف قيمة السلة وولاء العملاء.",
        chips: ["المغرب", "السعودية", "الإمارات"],
      },
      {
        title: "الطب والرعاية الصحية",
        description:
          "حملات احترافية تبرز الخبرة الطبية وتبني الثقة المؤسسية، مع مسارات حجز مباشرة تملأ جداول المواعيد بمرضى مؤهلين.",
        chips: ["العيادات", "مراكز التجميل", "حجز مباشر"],
      },
      {
        title: "المطاعم والضيافة",
        description:
          "محتوى بصري شهي وتغطية سينمائية تجعل مكانك حديث الجميع، مع عروض موسمية ترفع الحجوزات والطلبات المباشرة.",
        chips: ["مطاعم فاخرة", "تغطية رائجة", "عروض موسمية"],
      },
      {
        title: "العقارات والفخامة",
        description:
          "استهداف دقيق للمستثمرين والمشترين من أصحاب الثروات، لجذب عملاء جادّين جاهزين للمعاينة والاستثمار.",
        chips: ["مستثمرون أثرياء", "أبراج فاخرة", "السوق الخليجي"],
      },
      {
        title: "التعليم والأكاديميات",
        description:
          "نُبرز القيمة العلمية لدوراتك عبر صفحات هبوط مقنعة تزيد التسجيل والاشتراك في البرامج.",
        chips: ["أكاديميات", "مسار التسجيل", "ندوات"],
      },
      {
        title: "الشركات والبرمجيات التقنية",
        description:
          "نحوّل المنتجات التقنية المعقّدة إلى عروض قيمة واضحة تصل إلى صنّاع القرار عبر لينكدإن وبحث جوجل.",
        chips: ["صنّاع القرار", "مسار لينكدإن", "عروض تجريبية"],
      },
    ],

    aboutBadge: "من نحن",
    aboutTitle: "لا نبيع وعوداً فارغة.",
    aboutImgAlt: "أحد أعضاء فريق أدفي ميديا يعمل في مكتب الوكالة",
    aboutP: [
      "تأسست أدفي ميديا على مبدأ واحد: التسويق الرقمي الفعّال يجب أن يتحوّل إلى نمو مالي قابل للقياس، لا إلى مجرد إبهار بصري.",
      "على مدى أكثر من ست سنوات، أنجزنا حملات حقّقت ملايين المشاهدات والمبيعات لعلامات تجارية في المغرب والخليج.",
      "يجمع فريقنا بين خبراء التسويق بالأداء وصنّاع المحتوى الإعلاني ومتخصصي الأتمتة بالذكاء الاصطناعي.",
    ],
    est: "تأسست 2018",
    stats: [
      ["+6", "سنوات من الخبرة"],
      ["+100", "علامة ضاعفت ربحيتها"],
      ["98%", "رضا العملاء وتجديد الشراكة"],
      ["+380%", "متوسط العائد الإعلاني المحقّق"],
    ],
    rosterN: "87",
    rosterT:
      "عميلاً نشطاً يديرون معنا ميزانياتهم الإعلانية واستراتيجيات نموّهم في المغرب والخليج.",
    rosterCta: "انضم إلى عملائنا",

    ctaBadge: "نستقبل مشاريع جديدة هذا الربع",
    ctaTitle: "لديك منتج رائع؟ لنجعله حديث الجميع.",
    ctaDesc:
      "احجز استشارة استراتيجية مجانية مدتها 30 دقيقة. سنحلّل حملاتك الحالية، ونكشف فرص النمو الضائعة، ونضع خطة عمل واضحة تنقل مشروعك إلى مستوى أعلى من الأرباح.",
    cta1: "احجز استشارتك المجانية",
    cta2: "تواصل عبر واتساب",

    fAbout:
      "وكالة نمو رقمي تبني مسارات تسويقية عالية العائد، ومحتوى إعلانياً مؤثراً، وأنظمة أتمتة ذكية في المغرب ودول الخليج.",
    fH1: "خدماتنا الأساسية",
    fL1: [
      "التسويق بالأداء",
      "تحسين التحويل للمتاجر",
      "تصميم الهوية البصرية",
      "فيديو UGC الرائج",
    ],
    fH2: "الوكالة",
    fL2: ["عن أدفي ميديا", "منهجيتنا", "لماذا نحن", "أعمالنا"],
    fH3: "الأسواق",
    fL3: [
      "المغرب (المقر الرئيسي)",
      "المملكة العربية السعودية",
      "الإمارات العربية المتحدة",
    ],
    fH4: "تواصل مباشر",
    rights: "جميع الحقوق محفوظة.",
    top: "العودة إلى الأعلى",

    nfTitle: "الصفحة غير موجودة",
    nfText: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    backHome: "العودة إلى الرئيسية",
    readMore: "اقرأ المزيد",
    noPosts: "لا يوجد محتوى بعد.",
  },
};

export function getStrings(lang: Lang): SiteStrings {
  return STRINGS[lang];
}
