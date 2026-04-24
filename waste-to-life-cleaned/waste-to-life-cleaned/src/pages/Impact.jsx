import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Factory, Leaf, Recycle, Sprout, TrendingDown, Users } from 'lucide-react';
import { monthlyImpactData } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';

export default function Impact() {
  const { t, isRTL } = useLanguage();

  const milestones = [
    { value: '10K+', label: isRTL ? 'كجم نفايات محولة' : 'kg waste transformed', icon: Recycle },
    { value: '4K+', label: isRTL ? 'كجم سماد منتج' : 'kg compost produced', icon: Leaf },
    { value: '6K+', label: isRTL ? 'شتلة نمت' : 'seedlings grown', icon: Sprout },
    { value: '30K+', label: isRTL ? 'كجم CO₂ تم تجنبه' : 'kg CO₂ avoided', icon: TrendingDown },
    { value: '48', label: isRTL ? 'مزارع مدعوم' : 'farmers supported', icon: Users },
    { value: '95%', label: isRTL ? 'معدل تحويل النفايات' : 'waste conversion rate', icon: Factory },
  ];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={t('impact.title')} subtitle={t('impact.subtitle')} /></div></section>

      <section className="py-20 sm:py-28">
        <div className="container-app grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {milestones.map((item) => (
            <div key={item.label} className="rounded-3xl border border-border bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"><item.icon className="h-7 w-7 text-primary" /></div>
              <p className={`mb-1 text-3xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{item.value}</p>
              <p className={`text-sm text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={isRTL ? 'النمو الشهري' : 'Monthly Growth'} subtitle={isRTL ? 'تقدمنا خلال العام' : 'Our progress throughout the year'} />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-background p-6">
              <h3 className={`mb-6 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'النفايات المحولة (كجم)' : 'Waste Converted (kg)'}</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyImpactData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="waste" stroke="#70E000" fill="#70E000" fillOpacity={0.18} />
                  <Area type="monotone" dataKey="compost" stroke="#926C44" fill="#926C44" fillOpacity={0.14} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-3xl border border-border bg-background p-6">
              <h3 className={`mb-6 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'إنتاج الشتلات' : 'Seedling Production'}</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyImpactData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="seedlings" fill="#70E000" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-8 md:grid-cols-2 max-w-4xl">
          <div className="rounded-3xl border border-destructive/20 bg-destructive/5 p-8 text-center">
            <div className="mb-4 text-5xl">🥬</div>
            <h3 className={`mb-2 text-xl font-bold text-destructive ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'قبل: النفايات' : 'Before: Waste'}</h3>
            <p className={`text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? '12,500+ كجم من الخضروات كانت ستذهب إلى المكبات' : '12,500+ kg of vegetables that would go to landfills'}</p>
          </div>
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-8 text-center">
            <div className="mb-4 text-5xl">🌱</div>
            <h3 className={`mb-2 text-xl font-bold text-primary ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'بعد: الحياة' : 'After: Life'}</h3>
            <p className={`text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? '4,375 كجم سماد + 6,250 شتلة نامية' : '4,375 kg compost + 6,250 growing seedlings'}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
