import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function SectionHeader({ title, subtitle, light = false, center = true }) {
  const { isRTL } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn('mb-12', center && 'text-center')}
    >
      <h2 className={cn('mb-4 text-3xl font-bold sm:text-4xl md:text-5xl', light ? 'text-white' : 'text-foreground', isRTL ? 'font-arabic' : 'font-heading')}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn('max-w-2xl text-lg leading-8', center && 'mx-auto', light ? 'text-white/70' : 'text-muted-foreground', isRTL && 'font-arabic')}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
