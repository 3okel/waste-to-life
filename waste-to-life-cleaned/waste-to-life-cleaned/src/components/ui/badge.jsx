import { cn } from '@/lib/utils';

export default function Badge({ children, className = '' }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold', className)}>
      {children}
    </span>
  );
}
