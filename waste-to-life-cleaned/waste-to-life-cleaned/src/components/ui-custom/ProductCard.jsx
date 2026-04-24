import { Link } from 'react-router-dom';
import { Eye, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import Badge from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function ProductCard({ product, index = 0, type = 'compost' }) {
  const { t, lang, isRTL } = useLanguage();
  const name = lang === 'ar' ? product.nameAr : product.name;
  const description = lang === 'ar' ? product.descriptionAr : product.description;
  const statusLabel = product.status === 'available' ? t('products.available') : t('products.comingSoon');
  const badgeClass = product.status === 'available' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-accent/10 text-accent border-accent/20';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20">
        <div className="flex h-full items-center justify-center text-5xl">{type === 'compost' ? '🌱' : '🌿'}</div>
        <Badge className={cn('absolute top-3', isRTL ? 'left-3' : 'right-3', badgeClass)}>{statusLabel}</Badge>
      </div>
      <div className="p-5">
        <h3 className={cn('mb-2 text-lg font-bold', isRTL ? 'font-arabic' : 'font-heading')}>{name}</h3>
        <p className={cn('mb-4 text-sm leading-7 text-muted-foreground', isRTL && 'font-arabic')}>{description}</p>
        {product.price ? (
          <p className="mb-4 text-xl font-bold">${product.price} <span className="text-sm font-normal text-muted-foreground">/ {product.unit}</span></p>
        ) : (
          <p className={cn('mb-4 text-sm text-muted-foreground', isRTL && 'font-arabic')}>{product.season} · {product.growthTime}</p>
        )}
        <div className="flex gap-2">
          <Link to="/services" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">
            <ShoppingCart className="h-4 w-4" /> {t('products.orderNow')}
          </Link>
          <button className="rounded-full border border-border px-4 py-3"><Eye className="h-4 w-4" /></button>
        </div>
      </div>
    </motion.article>
  );
}
