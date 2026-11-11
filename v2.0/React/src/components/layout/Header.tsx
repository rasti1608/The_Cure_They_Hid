import { Link } from 'react-router-dom';
import { Navigation } from './Navigation';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../../context/LanguageContext';

export function Header() {
  const { isRTL } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1a1a2e]/95 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between h-16 gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center font-bold text-lg shadow-lg group-hover:shadow-orange-500/25 transition-shadow">
              TC
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold leading-tight">
                The Cure They Hid
              </h1>
              <p className="text-xs text-white/50 leading-tight">
                The Deposition
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex-1 flex justify-center">
            <Navigation />
          </div>

          {/* Language Selector */}
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
}
