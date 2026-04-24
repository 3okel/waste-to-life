import { compostProducts, seedlingProducts } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import ProductCard from '@/components/ui-custom/ProductCard';

export default function Products() {
  const { isRTL } = useLanguage();

  return (
    <div>
      <section className="bg-card py-24 sm:py-32">
        <div className="container-app text-center">
          <SectionHeader title={isRTL ? 'منتجاتنا' : 'Our Products'} subtitle={isRTL ? 'سماد عضوي وشتلات قابلة للزراعة من دورة تجدد حقيقية' : 'Organic compost and ready-to-grow seedlings from a real regenerative cycle'} />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={isRTL ? 'السماد العضوي' : 'Organic Compost'} subtitle={isRTL ? 'خيارات متعددة للحدائق والمزارع' : 'Multiple options for gardens and farms'} center={false} />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {compostProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} type="compost" />)}
          </div>
        </div>
      </section>

      <section className="bg-card py-20 sm:py-28">
        <div className="container-app">
          <SectionHeader title={isRTL ? 'الشتلات' : 'Seedlings'} subtitle={isRTL ? 'شتلات صحية جاهزة للزراعة' : 'Healthy seedlings ready for transplanting'} center={false} />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {seedlingProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} type="seedling" />)}
          </div>
        </div>
      </section>
    </div>
  );
}
