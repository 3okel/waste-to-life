import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Badge from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function BlogCard({ post, index = 0 }) {
  const { t, lang, isRTL } = useLanguage();
  const title = lang === 'ar' ? post.titleAr : post.title;
  const excerpt = lang === 'ar' ? post.excerptAr : post.excerpt;
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="relative aspect-video bg-gradient-to-br from-primary/15 to-accent/15">
        <div className="flex h-full items-center justify-center text-5xl">📝</div>
        <Badge className="absolute left-3 top-3 bg-secondary text-foreground border-transparent">{post.category}</Badge>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} {t('blog.minRead')}</span>
        </div>
        <h3 className={cn('mb-2 text-lg font-bold', isRTL ? 'font-arabic' : 'font-heading')}>{title}</h3>
        <p className={cn('mb-4 text-sm leading-7 text-muted-foreground', isRTL && 'font-arabic')}>{excerpt}</p>
        <button className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          {t('blog.readMore')} <Arrow className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}
