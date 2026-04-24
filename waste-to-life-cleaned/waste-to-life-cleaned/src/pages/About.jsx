import { motion } from 'framer-motion';
import { Eye, Globe, Heart, Leaf, Lightbulb, Recycle, Sprout, Target } from 'lucide-react';
import { coreValues } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';

const iconMap = { Recycle, Leaf, Lightbulb, Heart, Sprout, Globe };

export default function About() {
  const { t, lang, isRTL } = useLanguage();

  const timeline = [
    { year: '2024', title: isRTL ? 'ولادة الفكرة' : 'Idea Born', desc: isRTL ? 'بدأت الفكرة من مشاهدة هدر الخضروات في الأسواق' : 'The idea started from witnessing vegetable waste at markets' },
    { year: '2025', title: isRTL ? 'البحث والتطوير' : 'Research & Development', desc: isRTL ? 'تطوير عملية التحويل واختبار طرق التسميد' : 'Developing the conversion process and testing composting methods' },
    { year: '2025', title: isRTL ? 'أول شراكة' : 'First Partnership', desc: isRTL ? 'التعاون مع السوق المركزي لجمع النفايات' : 'Partnering with Central Market for waste collection' },
    { year: '2026', title: isRTL ? 'الإطلاق الكامل' : 'Full Launch', desc: isRTL ? 'إطلاق المنصة والمنتجات للعملاء والمزارعين' : 'Launching platform and products to customers and farmers' },
  ];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32">
        <div className="container-app grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader title={t('about.title')} subtitle={t('about.subtitle')} center={false} />
            <div className="space-y-6">
              <div className="rounded-3xl border border-border bg-background p-6">
                <h3 className={`mb-2 text-lg font-bold text-destructive ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('about.problem')}</h3>
                <p className={`leading-8 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'يتم إهدار ملايين الأطنان من الخضروات سنوياً بسبب العيوب الشكلية والإنتاج الزائد ورفض السوق.' : 'Millions of tons of vegetables are wasted annually due to cosmetic imperfections, overproduction, and market rejection.'}</p>
              </div>
              <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6">
                <h3 className={`mb-2 text-lg font-bold text-primary ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('about.solution')}</h3>
                <p className={`leading-8 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'نعترض الخضروات التالفة قبل وصولها إلى المكبات ونحوّلها إلى سماد عالي الجودة وشتلات قابلة للنمو.' : 'We intercept damaged vegetables before they reach landfills, transforming them into high-quality compost and viable seedlings.'}</p>
              </div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl">
            <img src="https://media.base44.com/images/public/69ded4b13399ce081fa4083c/e9ca65855_generated_4cc72876.png" alt="Sustainable farming" className="aspect-square h-full w-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-foreground p-10 text-white">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20"><Eye className="h-7 w-7 text-primary" /></div>
            <h3 className={`mb-4 text-2xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('about.vision')}</h3>
            <p className={`text-lg leading-8 text-white/70 ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'عالم لا تُهدر فيه الموارد العضوية، حيث تصبح كل نهاية بداية جديدة.' : 'A world where no organic resource is wasted, and every end becomes a new beginning.'}</p>
          </div>
          <div className="rounded-3xl border border-primary/20 bg-primary/10 p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20"><Target className="h-7 w-7 text-primary" /></div>
            <h3 className={`mb-4 text-2xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('about.mission')}</h3>
            <p className={`text-lg leading-8 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'بناء نظام مستدام يحول النفايات الزراعية إلى منتجات عضوية ذات قيمة مع نشر الوعي بالممارسات الدائرية.' : 'To build a scalable sustainable system that converts agricultural waste into valuable organic products while educating communities.'}</p>
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={isRTL ? 'قيمنا الأساسية' : 'Core Values'} subtitle={isRTL ? 'المبادئ التي توجه عملنا' : 'The principles that guide our work'} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val) => {
              const Icon = iconMap[val.icon];
              return (
                <div key={val.title} className="rounded-3xl border border-border bg-background p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10"><Icon className="h-6 w-6 text-primary" /></div>
                  <h3 className={`mb-2 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{lang === 'ar' ? val.titleAr : val.title}</h3>
                  <p className={`text-sm leading-7 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{lang === 'ar' ? val.descAr : val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app max-w-3xl">
          <SectionHeader title={isRTL ? 'رحلتنا' : 'Our Journey'} subtitle={isRTL ? 'من فكرة إلى واقع' : 'From idea to reality'} />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={item.year + item.title} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{item.year}</div>
                  {i < timeline.length - 1 && <div className="mt-2 w-0.5 flex-1 bg-border" />}
                </div>
                <div className="pb-3">
                  <h3 className={`mb-1 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{item.title}</h3>
                  <p className={`text-sm leading-7 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
