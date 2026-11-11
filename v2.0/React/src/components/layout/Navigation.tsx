import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

interface NavItem {
  path: string;
  labelKey: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', labelKey: 'home', label: 'Home' },
  { path: '/memorandum', labelKey: 'memorandum', label: 'Memorandum' },
  { path: '/transcript', labelKey: 'transcript', label: 'Transcript' },
  { path: '/exhibit-a', labelKey: 'exhibitA', label: 'Exhibit A' },
  { path: '/exhibit-b', labelKey: 'exhibitB', label: 'Exhibit B' },
  { path: '/exhibit-c', labelKey: 'exhibitC', label: 'Exhibit C' },
  { path: '/exhibit-d', labelKey: 'exhibitD', label: 'Exhibit D' },
];

export function Navigation() {
  const { isRTL } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
        : 'text-white/70 hover:text-white hover:bg-white/10'
    }`;

  return (
    <nav className="relative">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.path} to={item.path} className={getLinkClasses} end={item.path === '/'}>
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
        aria-expanded={isMobileMenuOpen}
        aria-label="Toggle navigation menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div
          className={`lg:hidden absolute top-full ${isRTL ? 'left-0' : 'right-0'} mt-2 w-56 bg-[#1a1a2e] border border-white/20 rounded-xl shadow-2xl z-50 overflow-hidden`}
        >
          <div className="p-2 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500/20 text-orange-400'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`
                }
                onClick={() => setIsMobileMenuOpen(false)}
                end={item.path === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
