import type { Language, LanguageCode, RTLLanguageCode } from '../types';

// RTL Language codes
export const RTL_LANGUAGES: RTLLanguageCode[] = ['ar', 'eg', 'he', 'ir', 'pk'];

// Check if a language code is RTL
export const isRTL = (code: LanguageCode): boolean => {
  return RTL_LANGUAGES.includes(code as RTLLanguageCode);
};

// All supported languages with metadata
export const LANGUAGES: Language[] = [
  // Tier 1 - Priority
  { code: 'en', name: 'English', nativeName: 'English', emoji: '🇺🇸', isRTL: false, order: 1 },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', emoji: '🇸🇰', isRTL: false, order: 2 },

  // European Languages
  { code: 'de', name: 'German', nativeName: 'Deutsch', emoji: '🇩🇪', isRTL: false, order: 10 },
  { code: 'fr', name: 'French', nativeName: 'Français', emoji: '🇫🇷', isRTL: false, order: 11 },
  { code: 'es', name: 'Spanish', nativeName: 'Español', emoji: '🇪🇸', isRTL: false, order: 12 },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', emoji: '🇮🇹', isRTL: false, order: 13 },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', emoji: '🇵🇹', isRTL: false, order: 14 },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', emoji: '🇵🇱', isRTL: false, order: 15 },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', emoji: '🇨🇿', isRTL: false, order: 16 },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', emoji: '🇭🇺', isRTL: false, order: 17 },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', emoji: '🇳🇱', isRTL: false, order: 18 },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', emoji: '🇷🇴', isRTL: false, order: 19 },

  // Eastern European
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', emoji: '🇺🇦', isRTL: false, order: 20 },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', emoji: '🇷🇺', isRTL: false, order: 21 },

  // Asian Languages
  { code: 'zh', name: 'Chinese', nativeName: '中文', emoji: '🇨🇳', isRTL: false, order: 30 },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', emoji: '🇯🇵', isRTL: false, order: 31 },
  { code: 'kr', name: 'Korean', nativeName: '한국어', emoji: '🇰🇷', isRTL: false, order: 32 },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', emoji: '🇹🇭', isRTL: false, order: 33 },
  { code: 'vn', name: 'Vietnamese', nativeName: 'Tiếng Việt', emoji: '🇻🇳', isRTL: false, order: 34 },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', emoji: '🇮🇩', isRTL: false, order: 35 },
  { code: 'ph', name: 'Filipino', nativeName: 'Filipino', emoji: '🇵🇭', isRTL: false, order: 36 },
  { code: 'bd', name: 'Bengali', nativeName: 'বাংলা', emoji: '🇧🇩', isRTL: false, order: 37 },

  // Middle Eastern / RTL Languages
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', emoji: '🇹🇷', isRTL: false, order: 40 },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', emoji: '🇸🇦', isRTL: true, order: 41 },
  { code: 'eg', name: 'Egyptian Arabic', nativeName: 'مصري', emoji: '🇪🇬', isRTL: true, order: 42 },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', emoji: '🇮🇱', isRTL: true, order: 43 },
  { code: 'ir', name: 'Persian', nativeName: 'فارسی', emoji: '🇮🇷', isRTL: true, order: 44 },
  { code: 'pk', name: 'Urdu', nativeName: 'اردو', emoji: '🇵🇰', isRTL: true, order: 45 },

  // African Languages
  { code: 'ng', name: 'Hausa', nativeName: 'Hausa', emoji: '🇳🇬', isRTL: false, order: 50 },
  { code: 'ke', name: 'Swahili', nativeName: 'Kiswahili', emoji: '🇰🇪', isRTL: false, order: 51 },
];

// Get language by code
export const getLanguageByCode = (code: LanguageCode): Language | undefined => {
  return LANGUAGES.find(lang => lang.code === code);
};

// Get sorted languages for display
export const getSortedLanguages = (): Language[] => {
  return [...LANGUAGES].sort((a, b) => a.order - b.order);
};

// Detect browser language
export const detectBrowserLanguage = (): LanguageCode => {
  const browserLang = navigator.language.split('-')[0].toLowerCase();
  const matchedLang = LANGUAGES.find(lang => lang.code === browserLang);
  return matchedLang ? matchedLang.code : 'en';
};

// Local storage key
export const LANGUAGE_STORAGE_KEY = 'thecuretheyhid-language';

// Get saved language from localStorage
export const getSavedLanguage = (): LanguageCode | null => {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && LANGUAGES.some(lang => lang.code === saved)) {
      return saved as LanguageCode;
    }
  } catch {
    // localStorage not available
  }
  return null;
};

// Save language to localStorage
export const saveLanguage = (code: LanguageCode): void => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // localStorage not available
  }
};

// Get initial language (saved > browser > default)
export const getInitialLanguage = (): LanguageCode => {
  return getSavedLanguage() || detectBrowserLanguage() || 'en';
};
