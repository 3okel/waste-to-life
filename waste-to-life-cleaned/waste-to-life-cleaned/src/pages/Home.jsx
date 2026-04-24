import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, FlaskConical, Flower2, Leaf, Play, Recycle, Scissors, Sprout, TrendingDown, Truck } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { compostProducts, impactStats, processSteps, seedlingProducts } from '@/data/mockData';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import StatCard from '@/components/ui-custom/StatCard';
import GrowthButton from '@/components/ui-custom/GrowthButton';
import ProductCard from '@/components/ui-custom/ProductCard';

const icons = { Truck, Scissors, Recycle, FlaskConical, Flower2 };

export default function Home() {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div>
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://media.base44.com/images/public/69ded4b13399ce081fa4083c/4106553ec_generated_25045b3f.png" alt="Seedling growing from soil" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/65 to-foreground/30" />
        </div>
        <div className="container-app relative z-10 py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-1 w-12 rounded-full bg-primary" />
              <span className="text-sm font-bold uppercase tracking-widest text-primary">{isRTL ? 'مشروع الاستدامة' : 'Sustainability Project'}</span>
            </div>
            <h1 className={`mb-2 text-5xl font-bold leading-none text-white sm:text-7xl ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('hero.title1')}</h1>
            <h1 className={`mb-8 text-5xl font-bold leading-none text-primary sm:text-7xl ${isRTL ? 'font-arabic' : 'font-heading'}`}>{t('hero.title2')}</h1>
            <p className={`mb-10 max-w-lg text-lg leading-8 text-white/80 ${isRTL ? 'font-arabic' : ''}`}>{t('hero.subtitle')}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services"><GrowthButton>{t('hero.cta1')}</GrowthButton></Link>
              <Link to="/partners"><GrowthButton primary={false} className="border-white text-white hover:bg-white hover:text-foreground">{t('hero.cta2')}</GrowthButton></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          <StatCard value={impactStats.vegetablesRescued} label={t('stats.rescued')} icon={Recycle} suffix="+" />
          <StatCard value={impactStats.compostProduced} label={t('stats.compost')} icon={Leaf} suffix=" kg" />
          <StatCard value={impactStats.seedlingsGrown} label={t('stats.seedlings')} icon={Sprout} suffix="+" />
          <StatCard value={impactStats.wasteReduced} label={t('stats.reduced')} icon={TrendingDown} suffix=" kg" />
        </div>
      </section>

      <section className="bg-card py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={t('howItWorks.title')} subtitle={t('howItWorks.subtitle')} />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:grid-cols-5">
            {processSteps.map((step, i) => {
              const Icon = icons[step.icon];
              return (
                <div key={step.title} className="text-center">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10"><Icon className="h-8 w-8 text-primary" /></div>
                  <div className="mx-auto -mt-5 mb-3 flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-xs font-bold text-white">{i + 1}</div>
                  <h3 className={`mb-1 text-sm font-bold ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? step.titleAr : step.title}</h3>
                  <p className={`text-xs leading-6 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? step.descriptionAr : step.description}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link to="/how-it-works"><GrowthButton primary={false}>{t('common.learnMore')} <Arrow className="h-4 w-4" /></GrowthButton></Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={isRTL ? 'شاهد قصتنا' : 'Watch Our Story'} subtitle={isRTL ? 'رحلة التحويل من النفايات إلى الحياة' : 'The transformation journey from waste to life'} />
          <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-3xl border border-border bg-muted">
            <img src="https://media.base44.com/images/public/69ded4b13399ce081fa4083c/e9ca65855_generated_4cc72876.png" alt="Compost facility" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/35">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-2xl shadow-primary/30"><Play className="h-8 w-8 fill-current text-primary-foreground" /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={t('products.title')} subtitle={t('products.subtitle')} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...compostProducts.slice(0, 2), ...seedlingProducts.slice(0, 2)].map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} type={i < 2 ? 'compost' : 'seedling'} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/products"><GrowthButton primary={false}>{t('common.viewAll')} <Arrow className="h-4 w-4" /></GrowthButton></Link>
          </div>
        </div>
      </section>

      <section className="bg-foreground py-20 text-white sm:py-28">
        <div className="container-app text-center">
          <SectionHeader light title={isRTL ? 'القيمة البيئية' : 'Environmental Value'} subtitle={isRTL ? 'كل خضروة تالفة هي فرصة لبداية جديدة' : 'Every damaged vegetable is an opportunity for a new beginning'} />
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {[
              ['🥬', isRTL ? 'تقليل الهدر' : 'Reduce Waste', isRTL ? 'تحويل النفايات العضوية بدلاً من إرسالها للمكبات' : 'Divert organic waste from landfills into productive use'],
              ['🌍', isRTL ? 'حماية الكوكب' : 'Protect Planet', isRTL ? 'تقليل انبعاثات غازات الاحتباس الحراري بشكل كبير' : 'Significantly reduce greenhouse gas emissions'],
              ['🌾', isRTL ? 'دعم الزراعة' : 'Support Farming', isRTL ? 'توفير سماد عضوي ميسور التكلفة للمزارعين' : 'Provide affordable organic fertilizer to farmers'],
            ].map(([emoji, title, desc]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <span className="mb-4 block text-4xl">{emoji}</span>
                <h3 className={`mb-3 text-xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{title}</h3>
                <p className={`text-sm leading-7 text-white/70 ${isRTL ? 'font-arabic' : ''}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app text-center">
          <h2 className={`mb-4 text-3xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'هل تريد رؤية نتائجنا؟' : 'Want to See Our Results?'}</h2>
          <p className={`mb-8 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'تتبع رحلة التحويل أو احسب أثرك البيئي' : 'Track the transformation journey or calculate your environmental impact'}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tracker"><GrowthButton>{t('nav.tracker')}</GrowthButton></Link>
            <Link to="/calculator"><GrowthButton primary={false}>{t('nav.calculator')}</GrowthButton></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
