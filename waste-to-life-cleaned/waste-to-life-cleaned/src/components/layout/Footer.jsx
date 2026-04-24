import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Sprout } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

export default function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/products', label: t('nav.products') },
    { path: '/services', label: t('nav.services') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const resources = [
    { path: '/how-it-works', label: t('nav.howItWorks') },
    { path: '/impact', label: t('nav.impact') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/calculator', label: t('nav.calculator') },
    { path: '/tracker', label: t('nav.tracker') },
  ];

  return (
    <footer className="bg-foreground text-white">
      <div className="container-app py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Sprout className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className={cn('text-lg font-bold', isRTL && 'font-arabic')}>
                {isRTL ? 'من النفايات إلى الحياة' : 'Waste to Life'}
              </span>
            </div>
            <p className={cn('text-sm leading-7 text-white/70', isRTL && 'font-arabic')}>{t('footer.tagline')}</p>
          </div>

          <div>
            <h3 className={cn('mb-4 text-sm font-bold uppercase tracking-wider', isRTL && 'font-arabic')}>{t('footer.quickLinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link className="text-sm text-white/70 transition hover:text-primary" to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={cn('mb-4 text-sm font-bold uppercase tracking-wider', isRTL && 'font-arabic')}>{t('footer.resources')}</h3>
            <ul className="space-y-3">
              {resources.map((item) => (
                <li key={item.path}>
                  <Link className="text-sm text-white/70 transition hover:text-primary" to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={cn('mb-4 text-sm font-bold uppercase tracking-wider', isRTL && 'font-arabic')}>{t('footer.connect')}</h3>
            <div className="space-y-3 text-sm text-white/70">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> info@wastolife.com</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +966 50 123 4567</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {isRTL ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <p className={cn(isRTL && 'font-arabic')}>© 2026 Waste to Life. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
