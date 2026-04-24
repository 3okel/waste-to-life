import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import GrowthButton from '@/components/ui-custom/GrowthButton';

export default function PageNotFound() {
  const { isRTL, t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <p className="mb-2 text-7xl font-bold text-primary">404</p>
        <h1 className={`mb-4 text-3xl font-bold ${isRTL ? 'font-arabic' : 'font-heading'}`}>{isRTL ? 'الصفحة غير موجودة' : 'Page Not Found'}</h1>
        <p className={`mb-8 text-muted-foreground ${isRTL ? 'font-arabic' : ''}`}>{isRTL ? 'الرابط الذي حاولت الوصول إليه غير متوفر.' : 'The page you are trying to reach is not available.'}</p>
        <Link to="/"><GrowthButton>{t('common.backHome')}</GrowthButton></Link>
      </div>
    </div>
  );
}
