import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Menu, Sprout, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

const navLinks = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/how-it-works', key: 'howItWorks' },
  { path: '/products', key: 'products' },
  { path: '/impact', key: 'impact' },
  { path: '/services', key: 'services' },
  { path: '/tracker', key: 'tracker' },
  { path: '/blog', key: 'blog' },
  { path: '/contact', key: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, toggleLang, lang, isRTL } = useLanguage();

  const renderLink = (link, mobile = false) => (
    <NavLink
      key={link.path}
      to={link.path}
      onClick={() => setOpen(false)}
      className={({ isActive }) => cn(
        'rounded-full px-4 py-2 text-sm transition-colors',
        isActive ? 'bg-foreground text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        mobile && 'block w-full rounded-xl px-4 py-3',
        isRTL && 'font-arabic'
      )}
    >
      {t(`nav.${link.key}`)}
    </NavLink>
  );

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Sprout className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className={cn('font-heading text-lg font-bold', isRTL && 'font-arabic')}>
            {isRTL ? 'من النفايات إلى الحياة' : 'Waste to Life'}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => renderLink(link))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm hover:bg-muted"
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'عربي' : 'EN'}
          </button>

          <Link to="/join-us" className="hidden sm:inline-flex rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
            {t('nav.joinUs')}
          </Link>

          <button className="lg:hidden rounded-xl p-2 hover:bg-muted" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="container-app space-y-2 py-4">
              {navLinks.map((link) => renderLink(link, true))}
              <Link
                to="/join-us"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground"
              >
                {t('nav.joinUs')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
