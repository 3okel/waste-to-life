import { useState } from 'react';
import { Package, CheckCircle2 } from 'lucide-react';
import { trackerBatches } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';

export default function Tracker() {
  const { isRTL } = useLanguage();
  const [selectedId, setSelectedId] = useState(trackerBatches[0].id);
  const selected = trackerBatches.find((batch) => batch.id === selectedId) || trackerBatches[0];

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={isRTL ? 'متتبع العملية' : 'Process Tracker'} subtitle={isRTL ? 'تابع رحلة تحول النفايات الخاصة بك' : 'Track the transformation journey of each waste batch'} /></div></section>
      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-8 lg:grid-cols-[360px,1fr]">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className={`mb-4 text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'الدفعات' : 'Batches'}</h3>
            <div className="space-y-3">
              {trackerBatches.map((batch) => (
                <button
                  key={batch.id}
                  onClick={() => setSelectedId(batch.id)}
                  className={`w-full rounded-2xl border px-4 py-4 text-left transition ${selectedId === batch.id ? 'border-primary bg-primary/10' : 'border-border bg-background hover:bg-muted'}`}
                >
                  <p className="font-bold">{batch.id}</p>
                  <p className={`text-sm text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? batch.sourceAr : batch.source}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{selected.id}</h3>
                <p className={`text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? selected.vegetableTypeAr : selected.vegetableType}</p>
              </div>
              <div className="rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">{selected.quantityKg} {isRTL ? 'كجم' : 'kg'}</div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className={`mb-4 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'المراحل' : 'Stages'}</h4>
                <div className="space-y-4">
                  {selected.stages.map((stage, index) => (
                    <div key={stage.name} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${stage.complete ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          {stage.complete ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                        </div>
                        {index < selected.stages.length - 1 && <div className={`mt-1 h-8 w-0.5 ${stage.complete ? 'bg-primary/30' : 'bg-border'}`} />}
                      </div>
                      <div>
                        <p className={`font-bold ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? stage.nameAr : stage.name}</p>
                        <p className="text-xs text-muted-foreground">{stage.date || (isRTL ? 'في الانتظار' : 'Pending')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center rounded-3xl bg-background p-8 text-center">
                <div>
                  <Package className="mx-auto mb-3 h-12 w-12 text-primary" />
                  <p className={`mb-2 text-lg font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'المخرجات المتوقعة' : 'Expected Output'}</p>
                  <p className={`text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'سماد:' : 'Compost:'} {selected.output.compostKg} {isRTL ? 'كجم' : 'kg'}</p>
                  <p className={`text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'شتلات:' : 'Seedlings:'} {selected.output.seedlings}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
