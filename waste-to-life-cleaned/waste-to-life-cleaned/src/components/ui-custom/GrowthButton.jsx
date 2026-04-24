import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function GrowthButton({ children, primary = true, className = '', ...props }) {
  const { isRTL } = useLanguage();

  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5',
        primary ? 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30' : 'border-2 border-foreground text-foreground hover:bg-foreground hover:text-white',
        isRTL && 'font-arabic',
        className
      )}
    >
      {children}
      <span className="h-2 w-2 rounded-full bg-current" />
    </button>
  );
}
