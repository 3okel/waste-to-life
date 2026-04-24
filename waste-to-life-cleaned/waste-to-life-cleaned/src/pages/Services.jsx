import { Package, Recycle, Sprout, Truck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';

export default function Services() {
  const { isRTL } = useLanguage();

  const services = [
    { icon: Truck, title: isRTL ? 'جمع النفايات الزراعية' : 'Waste Collection', desc: isRTL ? 'تنسيق جمع الخضروات التالفة من الأسواق والمزارع.' : 'Coordinated pickup of damaged vegetables from markets and farms.' },
    { icon: Recycle, title: isRTL ? 'إنتاج السماد' : 'Compost Production', desc: isRTL ? 'تحويل النفايات العضوية إلى سماد عالي الجودة.' : 'Convert organic waste into high-quality compost.' },
    { icon: Sprout, title: isRTL ? 'إنتاج الشتلات' : 'Seedling Production', desc: isRTL ? 'استخلاص البذور وإنماؤها إلى شتلات جاهزة.' : 'Extract seeds and grow them into ready seedlings.' },
    { icon: Package, title: isRTL ? 'توريد المنتجات' : 'Product Supply', desc: isRTL ? 'تزويد الحدائق والمزارع والجهات الشريكة بالمنتجات.' : 'Supply products to gardens, farms, and partner institutions.' },
  ];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={isRTL ? 'خدماتنا' : 'Our Services'} subtitle={isRTL ? 'من الجمع إلى الزراعة' : 'From collection to cultivation'} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-3xl border border-border bg-card p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"><service.icon className="h-7 w-7 text-primary" /></div>
              <h3 className={`mb-3 text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{service.title}</h3>
              <p className={`text-sm leading-7 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
