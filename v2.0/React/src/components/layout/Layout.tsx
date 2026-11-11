import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AIChatPanel } from '../ai';
import { useLanguage } from '../../context/LanguageContext';

export function Layout() {
  const { isRTL } = useLanguage();

  return (
    <div
      className="min-h-screen flex flex-col bg-[#1a1a2e] text-white"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AIChatPanel />
    </div>
  );
}
