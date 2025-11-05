// Complete Language System - FIXED getText() method

// 🌐 Language Mapping for Browser Detection
const browserLangMap = {
  'ar': 'ar',
  'ar-EG': 'eg',
  'bn': 'bd',
  'cs': 'cs',
  'de': 'de',
  'en': 'en',
  'es': 'es',
  'fr': 'fr',
  'he': 'he',
  'hi': 'hi',
  'hu': 'hu',
  'id': 'id',
  'fa': 'ir',
  'it': 'it',
  'ja': 'ja',
  'sw': 'ke',
  'ko': 'kr',
  'ha': 'ng',
  'nl': 'nl',
  'fil': 'ph',
  'tl': 'ph',
  'ur': 'pk',
  'pl': 'pl',
  'pt': 'pt',
  'ro': 'ro',
  'ru': 'ru',
  'sk': 'sk',
  'th': 'th',
  'tr': 'tr',
  'uk': 'uk',
  'vi': 'vn',
  'zh': 'zh',
  'zh-CN': 'zh',
  'zh-SG': 'zh'
};

class LanguageSystem {
  constructor() {
    const rawLang = navigator.language || navigator.userLanguage;
    const baseLang = rawLang.split('-')[0];
    const resolvedLang = browserLangMap[rawLang] || browserLangMap[baseLang] || 'en';

    this.currentLanguage = localStorage.getItem('preferredLanguage') || resolvedLang;
    this.languages = {};
    this.availableLanguages = [];
    this.isInitialized = false;

    console.log(`🌐 Browser language detected: ${rawLang} → Using: ${resolvedLang}`);
  }

  async init() {
    if (this.isInitialized) return;

    try {
      await this.detectAvailableLanguages();
      await this.loadLanguage(this.currentLanguage);
      this.isInitialized = true;
      console.log('🎉 Language system initialized successfully');
    } catch (error) {
      console.error('❌ Language system initialization failed:', error);
    }
  }

  async detectAvailableLanguages() {
    const commonLanguages = [
      'en', 'sk', 'de', 'fr', 'es', 'it', 'pt', 'pl', 'cs', 'hu', 'id',
      'ro', 'uk', 'ru', 'ar', 'he', 'hi', 'zh', 'kr', 'ja', 'nl', 'tr',
      'bd', 'pk', 'ph', 'eg', 'vn', 'ir', 'ng', 'ke', 'th'
    ];

    this.availableLanguages = [];

    for (const langCode of commonLanguages) {
      try {
        const response = await fetch(`languages/${langCode}.json`);
        if (response.ok) {
          const data = await response.json();
          this.availableLanguages.push({
            code: langCode,
            name: data.language?.name || langCode.toUpperCase(),
            emoji: data.language?.emoji || '',
            image: data.language?.image || '',
            order: data.language?.order || 999
          });
        }
      } catch (error) {}
    }

    this.availableLanguages.sort((a, b) => a.order - b.order);
    return this.availableLanguages;
  }

  async loadLanguage(languageCode) {
    try {
      const response = await fetch(`languages/${languageCode}.json`);
      if (!response.ok) throw new Error(`Failed to load ${languageCode}.json`);

      const data = await response.json();
      this.languages[languageCode] = data.content;
      this.currentLanguage = languageCode;
      localStorage.setItem('preferredLanguage', languageCode);

      console.log(`🔄 Loaded language: ${languageCode}`);
      return data;
    } catch (error) {
      console.error(`❌ Error loading language ${languageCode}:`, error);
      if (languageCode !== 'en') {
        console.log('🔄 Falling back to English...');
        return this.loadLanguage('en');
      }
      throw error;
    }
  }

  // FIXED getText() method - now properly returns undefined when key doesn't exist
  getText(key) {
    if (!this.languages[this.currentLanguage]) return undefined;
    const keys = key.split('.');
    let value = this.languages[this.currentLanguage];
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return undefined;  // ← FIXED: Return undefined instead of key
      }
    }
    return value;  // ← FIXED: Return value or undefined, not key
  }

  getAvailableLanguagesWithMetadata() {
    return this.availableLanguages;
  }
}

const languageSystem = new LanguageSystem();

class LanguageSelector {
  constructor(languageSystem) {
    this.languageSystem = languageSystem;
    this.isOpen = false;
  }

  async init() {
    await this.languageSystem.detectAvailableLanguages();
    this.buildSelector();
    this.bindEvents();
    this.toggleVisibility();
  }

  renderFlagElement(lang) {
    const container = document.createElement('span');
    container.className = 'flag-container';

    if (lang.image) {
      const img = document.createElement('img');
      img.src = `flags/${lang.image}`;
      img.alt = lang.code;
      img.className = 'flag-icon';
      container.appendChild(img);
    } else if (lang.emoji) {
      const emoji = document.createElement('span');
      emoji.className = 'flag-fallback';
      emoji.textContent = lang.emoji;
      container.appendChild(emoji);
    }

    return container;
  }

  buildSelector() {
    const languages = this.languageSystem.getAvailableLanguagesWithMetadata();
    const currentLang = languages.find(lang => lang.code === this.languageSystem.currentLanguage);

    const current = document.getElementById('languageCurrent');
    if (current && currentLang) {
      current.innerHTML = '';
      current.appendChild(this.renderFlagElement(currentLang));
      current.innerHTML += `<span>${currentLang.name}</span><span class="language-arrow">▼</span>`;
    }

    const optionsContainer = document.getElementById('languageOptions');
    if (!optionsContainer) return;
    optionsContainer.innerHTML = '';

    languages.forEach(lang => {
      const option = document.createElement('div');
      option.className = `language-option ${lang.code === this.languageSystem.currentLanguage ? 'current' : ''}`;
      option.appendChild(this.renderFlagElement(lang));
      const label = document.createElement('span');
      label.textContent = lang.name;
      option.appendChild(label);

      option.addEventListener('click', () => {
        if (lang.code !== this.languageSystem.currentLanguage) {
          this.switchLanguage(lang.code);
        }
        this.closeDropdown();
      });
      optionsContainer.appendChild(option);
    });
  }

  bindEvents() {
    const current = document.getElementById('languageCurrent');
    if (!current) return;

    current.addEventListener('click', e => {
      e.stopPropagation();
      this.toggleDropdown();
    });
    document.addEventListener('click', () => this.closeDropdown());
    const options = document.getElementById('languageOptions');
    if (options) options.addEventListener('click', e => e.stopPropagation());
  }

  toggleDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (!dropdown) return;
    this.isOpen = !this.isOpen;
    dropdown.classList.toggle('open', this.isOpen);
  }

  closeDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (!dropdown) return;
    this.isOpen = false;
    dropdown.classList.remove('open');
  }

  async switchLanguage(languageCode) {
    try {
      await this.languageSystem.loadLanguage(languageCode);
      this.buildSelector();
      applyTranslations();
    } catch (error) {
      console.error('❌ Error switching language:', error);
    }
  }

  toggleVisibility() {
    const selector = document.getElementById('languageSelector');
    if (!selector) return;
    const languages = this.languageSystem.getAvailableLanguagesWithMetadata();
    selector.style.display = languages.length > 1 ? 'block' : 'none';
  }
}

async function applyTranslations() {
  try {
    document.querySelectorAll('[data-translate]').forEach(element => {
      const key = element.getAttribute('data-translate');
      const translation = languageSystem.getText(key);
      if (element.tagName === 'TITLE') {
        element.textContent = translation;
      } else if (element.innerHTML.includes('<br>')) {
        element.innerHTML = translation;
      } else {
        element.textContent = translation;
      }
    });
    
    // Reinitialize toxic tooltips after language change
    if (typeof initializeToxicTooltips === 'function') {
      setTimeout(() => {
        initializeToxicTooltips();
      }, 100);
    }
  } catch (error) {
    console.error('❌ Error applying translations:', error);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await languageSystem.init();
    document.body.setAttribute('data-lang', languageSystem.currentLanguage);
    const languageSelector = new LanguageSelector(languageSystem);
    await languageSelector.init();
    await applyTranslations();
  } catch (error) {
    console.error('❌ Error initializing page:', error);
  }
});