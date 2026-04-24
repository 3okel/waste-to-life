import { useMemo, useState } from 'react';
import { blogPosts } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import SectionHeader from '@/components/ui-custom/SectionHeader';
import BlogCard from '@/components/ui-custom/BlogCard';

export default function Blog() {
  const { t, isRTL } = useLanguage();
  const [category, setCategory] = useState('all');

  const categories = ['all', 'sustainability', 'composting', 'agriculture', 'gardening'];
  const filtered = useMemo(() => category === 'all' ? blogPosts : blogPosts.filter((post) => post.category === category), [category]);

  return (
    <div>
      <section className="bg-card py-24 sm:py-32"><div className="container-app text-center"><SectionHeader title={t('blog.title')} subtitle={t('blog.subtitle')} />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)} className={`rounded-full px-4 py-2 text-sm transition ${category === cat ? 'bg-foreground text-white' : 'bg-background text-muted-foreground hover:bg-muted'}`}>
              {cat === 'all' ? (isRTL ? 'الكل' : 'All') : cat}
            </button>
          ))}
        </div>
      </div></section>
      <section className="py-16 sm:py-20">
        <div className="container-app grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, index) => <BlogCard key={post.id} post={post} index={index} />)}
        </div>
      </section>
    </div>
  );
}
