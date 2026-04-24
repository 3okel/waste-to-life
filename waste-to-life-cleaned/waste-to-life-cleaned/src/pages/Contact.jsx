import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import GrowthButton from '@/components/ui-custom/GrowthButton';

export default function Contact() {
  const { t, isRTL } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={t('contact.title')} subtitle={t('contact.subtitle')} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-8 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="rounded-2xl border border-input bg-background px-4 py-3" placeholder={t('contact.name')} />
              <input className="rounded-2xl border border-input bg-background px-4 py-3" type="email" placeholder={t('contact.email')} />
            </div>
            <input className="mt-4 w-full rounded-2xl border border-input bg-background px-4 py-3" placeholder={t('contact.subject')} />
            <textarea className="mt-4 min-h-40 w-full rounded-2xl border border-input bg-background px-4 py-3" placeholder={t('contact.message')} />
            <div className="mt-6">
              <GrowthButton type="submit">{t('contact.send')}</GrowthButton>
            </div>
            {sent && <p className={`mt-4 text-sm text-primary ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'تم إرسال الرسالة بنجاح.' : 'Message sent successfully.'}</p>}
          </form>
          <div className="rounded-3xl bg-foreground p-8 text-white">
            <h3 className={`mb-6 text-2xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'معلومات التواصل' : 'Contact Details'}</h3>
            <div className={`space-y-5 ${isRTL ? 'font-arabic' : ''}`}>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /> info@wastolife.com</p>
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /> +966 50 123 4567</p>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary" /> {isRTL ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</p>
              <p className="pt-4 text-white/70">{isRTL ? 'ساعات العمل: الأحد إلى الخميس، 9 صباحاً - 5 مساءً' : 'Working hours: Sunday to Thursday, 9 AM - 5 PM'}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
