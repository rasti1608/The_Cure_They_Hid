import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Language, LanguageCode } from '../types';
import {
  LANGUAGES,
  getLanguageByCode,
  getInitialLanguage,
  saveLanguage,
  isRTL,
} from '../utils/languages';

interface LanguageContextType {
  currentLanguage: Language;
  languageCode: LanguageCode;
  isRTL: boolean;
  languages: Language[];
  setLanguage: (code: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [languageCode, setLanguageCode] = useState<LanguageCode>(() => getInitialLanguage());

  const currentLanguage = getLanguageByCode(languageCode) || LANGUAGES[0];
  const rtl = isRTL(languageCode);

  // Update document attributes when language changes
  useEffect(() => {
    document.documentElement.lang = languageCode;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  }, [languageCode, rtl]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageCode(code);
    saveLanguage(code);
  }, []);

  const value: LanguageContextType = {
    currentLanguage,
    languageCode,
    isRTL: rtl,
    languages: LANGUAGES,
    setLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
