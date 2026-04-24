import { useState } from 'react';
import { Heart, Package, Tractor, Users } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import GrowthButton from '@/components/ui-custom/GrowthButton';

export default function JoinUs() {
  const { t, isRTL } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const audiences = [
    { icon: Tractor, title: t('joinUs.farmers'), benefits: isRTL ? ['الحصول على سماد مجاني أو مخفض', 'دعم تقني للزراعة المستدامة', 'أولوية في الشتلات الجديدة'] : ['Get free or discounted compost', 'Technical support for sustainable farming', 'Priority access to new seedlings'] },
    { icon: Package, title: t('joinUs.suppliers'), benefits: isRTL ? ['تحويل نفاياتك إلى قيمة', 'تقليل تكاليف التخلص من النفايات', 'تعزيز صورتك البيئية'] : ['Convert your waste into value', 'Reduce disposal costs', 'Enhance your environmental image'] },
    { icon: Heart, title: t('joinUs.volunteers'), benefits: isRTL ? ['المشاركة في الحملات البيئية', 'المساهمة في التوعية المجتمعية', 'اكتساب خبرة عملية'] : ['Join environmental campaigns', 'Support community awareness', 'Gain practical experience'] },
  ];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={t('joinUs.title')} subtitle={t('joinUs.subtitle')} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-6 lg:grid-cols-3">
          {audiences.map((item) => (
            <div key={item.title} className="rounded-3xl border border-border bg-card p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"><item.icon className="h-7 w-7 text-primary" /></div>
              <h3 className={`mb-4 text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{item.title}</h3>
              <ul className={`space-y-3 text-sm text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{item.benefits.map((benefit) => <li key={benefit}>• {benefit}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-foreground py-20 text-white sm:py-28">
        <div className="container-app max-w-3xl">
          <SectionHeader light title={isRTL ? 'قدم الآن' : 'Apply Now'} subtitle={isRTL ? 'شاركنا كيف تريد أن تكون جزءاً من الرحلة' : 'Tell us how you want to be part of the journey'} />
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); e.currentTarget.reset(); }} className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-white/50" placeholder={isRTL ? 'الاسم' : 'Name'} />
              <input className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-white/50" placeholder={isRTL ? 'البريد الإلكتروني' : 'Email'} />
            </div>
            <select className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white">
              <option value="">{isRTL ? 'اختر الفئة' : 'Choose category'}</option>
              <option>{t('joinUs.farmers')}</option>
              <option>{t('joinUs.suppliers')}</option>
              <option>{t('joinUs.volunteers')}</option>
            </select>
            <textarea className="min-h-32 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-white/50" placeholder={isRTL ? 'اكتب نبذة قصيرة عن اهتمامك' : 'Write a short note about your interest'} />
            <GrowthButton type="submit">{t('joinUs.apply')}</GrowthButton>
            {submitted && <p className={`text-primary ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'تم استلام طلبك.' : 'Your application has been received.'}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
