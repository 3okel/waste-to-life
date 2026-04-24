import { useMemo, useState } from 'react';
import { Leaf, Recycle, Sprout, Wind } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import GrowthButton from '@/components/ui-custom/GrowthButton';

function calculateImpact(kgWaste) {
  return {
    compost: (kgWaste * 0.35).toFixed(1),
    seedlings: Math.floor(kgWaste / 2),
    co2Saved: (kgWaste * 2.5).toFixed(1),
    landfillAvoided: (kgWaste * 0.9).toFixed(1),
  };
}

export default function Calculator() {
  const { t, isRTL } = useLanguage();
  const [kgWaste, setKgWaste] = useState(100);
  const [showResults, setShowResults] = useState(false);

  const results = useMemo(() => calculateImpact(kgWaste), [kgWaste]);

  const resultCards = [
    { icon: Leaf, label: t('calculator.compostOutput'), value: `${results.compost} kg`, color: 'bg-primary/10 text-primary' },
    { icon: Recycle, label: t('calculator.wasteAvoided'), value: `${results.landfillAvoided} kg`, color: 'bg-accent/10 text-accent' },
    { icon: Wind, label: t('calculator.co2Saved'), value: `${results.co2Saved} kg`, color: 'bg-emerald-500/10 text-emerald-600' },
    { icon: Sprout, label: t('calculator.seedlingsProduced'), value: `${results.seedlings}`, color: 'bg-lime-500/10 text-lime-600' },
  ];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={t('calculator.title')} subtitle={t('calculator.subtitle')} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app max-w-3xl">
          <div className="mb-8 rounded-3xl border border-border bg-card p-8 sm:p-10">
            <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
              <h3 className={`text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('calculator.inputLabel')}</h3>
              <input
                type="number"
                min="0"
                max="10000"
                value={kgWaste}
                onChange={(e) => setKgWaste(Number(e.target.value) || 0)}
                className="w-32 rounded-2xl border border-input bg-background px-4 py-3 text-center"
              />
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={kgWaste}
              onChange={(e) => setKgWaste(Number(e.target.value))}
              className="w-full accent-lime-400"
            />
            <div className="mt-6">
              <GrowthButton onClick={() => setShowResults(true)}>{t('calculator.calculate')}</GrowthButton>
            </div>
          </div>

          {showResults && (
            <div className="grid gap-4 sm:grid-cols-2">
              {resultCards.map((item) => (
                <div key={item.label} className="rounded-3xl border border-border bg-card p-6">
                  <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}><item.icon className="h-7 w-7" /></div>
                  <p className={`mb-2 text-2xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{item.value}</p>
                  <p className={`text-sm text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
