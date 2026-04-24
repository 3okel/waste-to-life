import { Building2, Handshake, Landmark, Tractor } from 'lucide-react';
import { partners } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';

const icons = {
  market: Building2,
  farm: Tractor,
  company: Handshake,
  government: Landmark,
};

export default function Partners() {
  const { lang, isRTL } = useLanguage();

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={isRTL ? 'شركاؤنا' : 'Our Partners'} subtitle={isRTL ? 'من الأسواق إلى المزارع والجهات الداعمة' : 'From markets to farms and supporting institutions'} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => {
            const Icon = icons[partner.type] || Handshake;
            return (
              <div key={partner.id} className="rounded-3xl border border-border bg-card p-6">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"><Icon className="h-7 w-7 text-primary" /></div>
                <h3 className={`mb-2 text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{lang === 'ar' ? partner.nameAr : partner.name}</h3>
                <p className={`text-sm text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{partner.type}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="bg-foreground py-20 text-white sm:py-28">
        <div className="container-app max-w-4xl text-center">
          <SectionHeader light title={isRTL ? 'لماذا الشراكة؟' : 'Why Partner With Us?'} subtitle={isRTL ? 'لأننا نحول المسؤولية البيئية إلى أثر عملي قابل للقياس' : 'Because we turn environmental responsibility into measurable practical impact'} />
          <div className={`grid gap-4 text-sm text-white/80 md:grid-cols-3 ${isRTL ? 'font-arabic' : ''}`}>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">{isRTL ? 'تقليل تكاليف الهدر وإدارة الفائض' : 'Reduce waste management costs and surplus losses'}</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">{isRTL ? 'تعزيز السمعة البيئية للشريك' : 'Strengthen the partner’s environmental reputation'}</div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">{isRTL ? 'توفير منتجات عضوية مفيدة للمجتمع' : 'Create useful organic products for the community'}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
