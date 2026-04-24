import { FlaskConical, Flower2, Recycle, Scissors, Truck } from 'lucide-react';
import { processSteps } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import ProcessStep from '@/components/ui-custom/ProcessStep';

const icons = { Truck, Scissors, Recycle, FlaskConical, Flower2 };

export default function HowItWorks() {
  const { isRTL } = useLanguage();

  return (
    <div>
      <section className="bg-card py-24 sm:py-32">
        <div className="container-app text-center">
          <SectionHeader title={isRTL ? 'كيف يعمل النظام' : 'How the System Works'} subtitle={isRTL ? 'من الخضار التالفة إلى منتجات نافعة خلال خمس مراحل واضحة' : 'From damaged vegetables to useful products in five clear stages'} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app grid gap-10 md:grid-cols-5">
          {processSteps.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <ProcessStep
                key={step.title}
                step={{ title: isRTL ? step.titleAr : step.title, description: isRTL ? step.descriptionAr : step.description }}
                index={index}
                total={processSteps.length}
                icon={Icon}
              />
            );
          })}
        </div>
      </section>

      <section className="bg-foreground py-20 text-white sm:py-28">
        <div className="container-app grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className={`mb-4 text-2xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'ما الذي يميز العملية؟' : 'What Makes the Process Special?'}</h3>
            <ul className={`space-y-4 text-white/80 ${isRTL ? 'font-arabic' : ''}`}>
              <li>• {isRTL ? 'تقليل الهدر العضوي قبل وصوله للمكبات' : 'Reduces organic waste before it reaches landfills'}</li>
              <li>• {isRTL ? 'تحويل نفس المصدر إلى أكثر من مخرج مفيد' : 'Transforms one source into multiple useful outputs'}</li>
              <li>• {isRTL ? 'دعم المزارعين والحدائق المنزلية بمنتجات عملية' : 'Supports farmers and home gardens with practical products'}</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl">
            <img src="https://media.base44.com/images/public/69ded4b13399ce081fa4083c/e9ca65855_generated_4cc72876.png" alt="Process" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
