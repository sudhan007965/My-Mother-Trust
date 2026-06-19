import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import { useLanguage } from '../context/LanguageContext';

interface LayoutProps {
  variant?: 'home' | 'inner';
}

export default function Layout({ variant = 'inner' }: LayoutProps) {
  const { lang, t, toggleLang } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar lang={lang} toggleLang={toggleLang} t={t} variant={variant} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer t={t} />
      <FloatingButtons />
    </div>
  );
}
