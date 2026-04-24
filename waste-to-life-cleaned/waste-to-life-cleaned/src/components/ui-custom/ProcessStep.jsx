import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function ProcessStep({ step, index, total, icon: Icon }) {
  const { isRTL } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative"
    >
      {index < total - 1 && (
        <div className={cn('absolute top-10 hidden h-0.5 bg-gradient-to-r from-primary/40 to-primary/10 md:block', isRTL ? 'right-10 -left-10' : 'left-10 -right-10')} />
      )}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-primary/20 bg-primary/10">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <div className="relative z-20 -mt-8 mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-xs font-bold text-white">{index + 1}</div>
        <h3 className={cn('mb-2 text-lg font-bold', isRTL ? 'font-arabic' : 'font-heading')}>{step.title}</h3>
        <p className={cn('max-w-[200px] text-sm leading-7 text-muted-foreground', isRTL && 'font-arabic')}>{step.description}</p>
      </div>
    </motion.div>
  );
}
