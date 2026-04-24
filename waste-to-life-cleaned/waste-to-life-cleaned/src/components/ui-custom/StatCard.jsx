import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function StatCard({ value, label, icon: Icon, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { isRTL } = useLanguage();

  useEffect(() => {
    if (!isInView) return;
    const duration = 1600;
    const steps = 50;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-border bg-card p-6 text-center"
    >
      {Icon && (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
          <Icon className="h-7 w-7 text-primary" />
        </div>
      )}
      <p className={cn('text-3xl font-bold sm:text-4xl', isRTL ? 'font-arabic' : 'font-heading')}>
        {count.toLocaleString()}{suffix}
      </p>
      <p className={cn('mt-2 text-sm text-muted-foreground', isRTL && 'font-arabic')}>{label}</p>
    </motion.div>
  );
}
