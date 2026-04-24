import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '@/hooks/useLanguage';
import PublicLayout from '@/components/layout/PublicLayout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import HowItWorks from '@/pages/HowItWorks';
import Products from '@/pages/Products';
import Impact from '@/pages/Impact';
import Partners from '@/pages/Partners';
import Services from '@/pages/Services';
import Contact from '@/pages/Contact';
import Tracker from '@/pages/Tracker';
import Blog from '@/pages/Blog';
import JoinUs from '@/pages/JoinUs';
import Calculator from '@/pages/Calculator';
import PageNotFound from '@/pages/PageNotFound';

export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/products" element={<Products />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/join-us" element={<JoinUs />} />
          <Route path="/calculator" element={<Calculator />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </LanguageProvider>
  );
}
