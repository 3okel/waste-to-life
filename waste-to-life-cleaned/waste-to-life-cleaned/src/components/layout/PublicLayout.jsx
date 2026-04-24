import { Outlet } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function PublicLayout() {
  const { isRTL } = useLanguage();

  return (
    <div className={cn('min-h-screen bg-background text-foreground', isRTL ? 'font-arabic' : 'font-body')} dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />
      <main className="pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
