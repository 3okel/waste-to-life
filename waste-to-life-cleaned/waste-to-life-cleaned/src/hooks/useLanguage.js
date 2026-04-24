import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
  en: {
    nav: {
      home: 'Home', about: 'About', howItWorks: 'How It Works', products: 'Products',
      impact: 'Impact', services: 'Services', contact: 'Contact', tracker: 'Tracker',
      blog: 'Blog', joinUs: 'Join Us', calculator: 'Calculator', partners: 'Partners'
    },
    hero: {
      title1: 'From Waste', title2: 'To Life',
      subtitle: 'Transforming damaged vegetables into organic compost and thriving seedlings. Every waste is a seed of new beginning.',
      cta1: 'Order Compost', cta2: 'Collaborate With Us'
    },
    stats: {
      rescued: 'Tons Rescued', compost: 'Compost Produced', seedlings: 'Seedlings Grown', reduced: 'Waste Reduced'
    },
    howItWorks: {
      title: 'How It Works', subtitle: 'Our 5-step transformation process'
    },
    products: {
      title: 'Our Products', subtitle: "Premium organic outputs from nature's cycle",
      orderNow: 'Order Now', available: 'Available', comingSoon: 'Coming Soon', inStock: 'In Stock'
    },
    impact: {
      title: 'Our Impact', subtitle: 'Measurable environmental change'
    },
    about: {
      title: 'About The Project', subtitle: 'A regenerative cycle turning loss into growth',
      problem: 'The Problem', solution: 'Our Solution', vision: 'Vision', mission: 'Mission'
    },
    partners: { title: 'Our Partners', subtitle: 'Building a sustainable future together' },
    contact: {
      title: 'Get In Touch', subtitle: "We'd love to hear from you", name: 'Full Name', email: 'Email',
      subject: 'Subject', message: 'Message', send: 'Send Message'
    },
    services: { title: 'Our Services', subtitle: 'From collection to cultivation' },
    tracker: { title: 'Process Tracker', subtitle: "Track your waste's transformation journey" },
    blog: { title: 'Awareness & Education', subtitle: 'Learn about sustainability and organic farming', readMore: 'Read More', minRead: 'min read' },
    joinUs: { title: 'Join Our Movement', subtitle: 'Be part of the transformation', farmers: 'Farmers', suppliers: 'Suppliers', volunteers: 'Volunteers', apply: 'Apply Now' },
    calculator: {
      title: 'Sustainability Calculator', subtitle: 'See the impact of your contribution', inputLabel: 'Vegetable Waste (kg)',
      calculate: 'Calculate Impact', compostOutput: 'Compost Output', wasteAvoided: 'Landfill Waste Avoided',
      co2Saved: 'CO₂ Saved', seedlingsProduced: 'Seedlings Possible'
    },
    footer: {
      tagline: 'Turning waste into life, one vegetable at a time.', quickLinks: 'Quick Links',
      resources: 'Resources', connect: 'Connect', rights: 'All rights reserved.'
    },
    common: { learnMore: 'Learn More', getStarted: 'Get Started', viewAll: 'View All', kg: 'kg', tons: 'tons', backHome: 'Back Home' }
  },
  ar: {
    nav: {
      home: 'الرئيسية', about: 'عن المشروع', howItWorks: 'كيف يعمل', products: 'المنتجات',
      impact: 'الأثر', services: 'الخدمات', contact: 'اتصل بنا', tracker: 'تتبع العملية',
      blog: 'المدونة', joinUs: 'انضم إلينا', calculator: 'الحاسبة', partners: 'الشركاء'
    },
    hero: {
      title1: 'من النفايات', title2: 'إلى الحياة',
      subtitle: 'تحويل الخضروات التالفة إلى سماد عضوي وشتلات مزدهرة. كل نفاية هي بذرة لبداية جديدة.',
      cta1: 'اطلب السماد', cta2: 'تعاون معنا'
    },
    stats: {
      rescued: 'أطنان تم إنقاذها', compost: 'سماد منتج', seedlings: 'شتلات نمت', reduced: 'نفايات مخفضة'
    },
    howItWorks: {
      title: 'كيف يعمل', subtitle: 'عملية التحويل في 5 خطوات'
    },
    products: {
      title: 'منتجاتنا', subtitle: 'مخرجات عضوية فاخرة من دورة الطبيعة',
      orderNow: 'اطلب الآن', available: 'متوفر', comingSoon: 'قريباً', inStock: 'في المخزون'
    },
    impact: { title: 'أثرنا', subtitle: 'تغيير بيئي قابل للقياس' },
    about: {
      title: 'عن المشروع', subtitle: 'دورة تجديدية تحول الخسارة إلى نمو',
      problem: 'المشكلة', solution: 'حلنا', vision: 'الرؤية', mission: 'الرسالة'
    },
    partners: { title: 'شركاؤنا', subtitle: 'نبني مستقبلاً مستداماً معاً' },
    contact: {
      title: 'تواصل معنا', subtitle: 'يسعدنا سماعك', name: 'الاسم الكامل', email: 'البريد الإلكتروني',
      subject: 'الموضوع', message: 'الرسالة', send: 'إرسال الرسالة'
    },
    services: { title: 'خدماتنا', subtitle: 'من الجمع إلى الزراعة' },
    tracker: { title: 'متتبع العملية', subtitle: 'تابع رحلة تحول النفايات الخاصة بك' },
    blog: { title: 'التوعية والتثقيف', subtitle: 'تعرف على الاستدامة والزراعة العضوية', readMore: 'اقرأ المزيد', minRead: 'دقائق قراءة' },
    joinUs: { title: 'انضم لحركتنا', subtitle: 'كن جزءاً من التحويل', farmers: 'المزارعون', suppliers: 'الموردون', volunteers: 'المتطوعون', apply: 'قدم الآن' },
    calculator: {
      title: 'حاسبة الاستدامة', subtitle: 'شاهد أثر مساهمتك', inputLabel: 'نفايات الخضروات (كجم)',
      calculate: 'احسب الأثر', compostOutput: 'إنتاج السماد', wasteAvoided: 'نفايات مكب تم تجنبها',
      co2Saved: 'CO₂ تم توفيره', seedlingsProduced: 'شتلات ممكنة'
    },
    footer: {
      tagline: 'تحويل النفايات إلى حياة، خضروة تلو الأخرى.', quickLinks: 'روابط سريعة',
      resources: 'الموارد', connect: 'تواصل', rights: 'جميع الحقوق محفوظة.'
    },
    common: { learnMore: 'اعرف المزيد', getStarted: 'ابدأ الآن', viewAll: 'عرض الكل', kg: 'كجم', tons: 'أطنان', backHome: 'العودة للرئيسية' }
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('wtl-lang') || 'en');

  useEffect(() => {
    localStorage.setItem('wtl-lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (path) => {
    const keys = path.split('.');
    let value = translations[lang];
    for (const key of keys) value = value?.[key];
    return value || path;
  };

  const value = useMemo(() => ({
    lang,
    setLang,
    t,
    toggleLang: () => setLang((prev) => (prev === 'en' ? 'ar' : 'en')),
    isRTL: lang === 'ar',
  }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
