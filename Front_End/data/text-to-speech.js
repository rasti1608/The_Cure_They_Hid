// Text-to-Speech System for TheCureTheyHid.com
// Uses Web Speech API with multilingual support

class TextToSpeechPlayer {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.utterance = null;
    this.currentLanguage = 'en';
    this.currentSpeed = 1.0;
    this.isPlaying = false;
    this.isPaused = false;
    this.textQueue = [];
    this.currentIndex = 0;

    // Language code mapping for speech synthesis
    this.languageMap = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'it': 'it-IT',
      'pt': 'pt-PT',
      'ru': 'ru-RU',
      'ar': 'ar-SA',
      'eg': 'ar-EG',
      'zh': 'zh-CN',
      'ja': 'ja-JP',
      'kr': 'ko-KR',
      'hi': 'hi-IN',
      'he': 'he-IL',
      'nl': 'nl-NL',
      'pl': 'pl-PL',
      'cs': 'cs-CZ',
      'sk': 'sk-SK',
      'hu': 'hu-HU',
      'ro': 'ro-RO',
      'uk': 'uk-UA',
      'tr': 'tr-TR',
      'th': 'th-TH',
      'vn': 'vi-VN',
      'id': 'id-ID',
      'bd': 'bn-BD',
      'pk': 'ur-PK',
      'ir': 'fa-IR',
      'ph': 'fil-PH',
      'ng': 'ha-NG',
      'ke': 'sw-KE'
    };
  }

  // Initialize TTS with current language from language system
  init(languageCode = null) {
    if (languageCode) {
      this.currentLanguage = languageCode;
    } else if (typeof languageSystem !== 'undefined') {
      this.currentLanguage = languageSystem.currentLanguage || 'en';
    } else {
      this.currentLanguage = localStorage.getItem('preferredLanguage') || 'en';
    }

    console.log('🎙️ TTS initialized with language:', this.currentLanguage);
    return this;
  }

  // Extract clean text from content areas, skip navigation and UI elements
  extractTextContent(contentSelector = '.content, .memorandum-content, .transcript-content, main, article') {
    const textParts = [];
    const contentAreas = document.querySelectorAll(contentSelector);

    if (contentAreas.length === 0) {
      console.warn('⚠️ No content areas found with selector:', contentSelector);
      return [];
    }

    contentAreas.forEach(area => {
      // Clone the area to avoid modifying the DOM
      const clone = area.cloneNode(true);

      // Remove elements we don't want to read
      const skipSelectors = [
        'nav', 'button', '.back-to-main', '.back-to-main-top',
        'script', 'style', '.audio-player', '.controls',
        '.nav-button', '.language-selector', '.footer',
        '[data-no-speak]', '.disclaimer-box'
      ];

      skipSelectors.forEach(selector => {
        clone.querySelectorAll(selector).forEach(el => el.remove());
      });

      // Extract text from remaining elements
      const walker = document.createTreeWalker(
        clone,
        NodeFilter.SHOW_TEXT,
        null,
        false
      );

      let node;
      while (node = walker.nextNode()) {
        const text = node.textContent.trim();
        if (text && text.length > 0) {
          textParts.push(text);
        }
      }
    });

    return textParts;
  }

  // Prepare text for speech
  prepareText(customSelector = null) {
    const selector = customSelector || '.content, .memorandum-content, .transcript-content, main, article';
    this.textQueue = this.extractTextContent(selector);
    this.currentIndex = 0;

    console.log('📝 Prepared', this.textQueue.length, 'text segments for TTS');
    return this.textQueue.length;
  }

  // Get speech synthesis voice for current language
  getVoice() {
    const voices = this.synthesis.getVoices();
    const langCode = this.languageMap[this.currentLanguage] || 'en-US';

    // Try to find exact match
    let voice = voices.find(v => v.lang === langCode);

    // Try to find language family match (e.g., en-US for en-GB)
    if (!voice) {
      const langFamily = langCode.split('-')[0];
      voice = voices.find(v => v.lang.startsWith(langFamily));
    }

    // Fallback to default
    if (!voice) {
      voice = voices.find(v => v.default);
    }

    console.log('🔊 Using voice:', voice?.name || 'default', '(', voice?.lang || 'unknown', ')');
    return voice;
  }

  // Create utterance with all settings
  createUtterance(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = this.currentSpeed;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const voice = this.getVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = this.languageMap[this.currentLanguage] || 'en-US';
    }

    return utterance;
  }

  // Play text-to-speech
  play(customSelector = null) {
    if (this.isPaused) {
      // Resume from pause
      this.synthesis.resume();
      this.isPlaying = true;
      this.isPaused = false;
      this.updateUI();
      console.log('▶️ TTS resumed');
      return;
    }

    // Stop any existing speech
    this.synthesis.cancel();

    // Prepare text if not already done
    if (this.textQueue.length === 0) {
      const count = this.prepareText(customSelector);
      if (count === 0) {
        console.warn('⚠️ No text content found to read');
        alert('No text content found to read.');
        return;
      }
    }

    this.isPlaying = true;
    this.isPaused = false;
    this.currentIndex = 0;

    this.speakNext();
    this.updateUI();
    console.log('▶️ TTS started');
  }

  // Speak next segment in queue
  speakNext() {
    if (this.currentIndex >= this.textQueue.length) {
      this.stop();
      return;
    }

    const text = this.textQueue[this.currentIndex];
    this.utterance = this.createUtterance(text);

    this.utterance.onend = () => {
      this.currentIndex++;
      if (this.isPlaying && !this.isPaused) {
        this.speakNext();
      }
    };

    this.utterance.onerror = (event) => {
      console.error('❌ TTS error:', event.error);
      this.currentIndex++;
      if (this.isPlaying && !this.isPaused) {
        this.speakNext();
      }
    };

    this.synthesis.speak(this.utterance);
  }

  // Pause speech
  pause() {
    if (this.isPlaying && !this.isPaused) {
      this.synthesis.pause();
      this.isPlaying = false;
      this.isPaused = true;
      this.updateUI();
      console.log('⏸️ TTS paused');
    }
  }

  // Stop speech completely
  stop() {
    this.synthesis.cancel();
    this.isPlaying = false;
    this.isPaused = false;
    this.currentIndex = 0;
    this.updateUI();
    console.log('⏹️ TTS stopped');
  }

  // Toggle play/pause
  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  // Set playback speed
  setSpeed(speed) {
    this.currentSpeed = speed;

    // If currently playing, restart with new speed
    if (this.isPlaying && !this.isPaused) {
      const wasPlaying = true;
      const currentIdx = this.currentIndex;
      this.synthesis.cancel();
      this.currentIndex = currentIdx;
      if (wasPlaying) {
        this.speakNext();
      }
    }

    this.updateUI();
    console.log('⚡ Speed set to:', speed + 'x');
  }

  // Update UI elements
  updateUI() {
    // Update play/pause button
    const playBtn = document.getElementById('tts-play-pause');
    if (playBtn) {
      if (this.isPlaying) {
        playBtn.textContent = '⏸️';
        playBtn.setAttribute('aria-label', 'Pause');
        playBtn.title = 'Pause';
      } else {
        playBtn.textContent = '▶️';
        playBtn.setAttribute('aria-label', 'Play');
        playBtn.title = 'Play';
      }
    }

    // Update speed selector
    const speedSelect = document.getElementById('tts-speed');
    if (speedSelect) {
      speedSelect.value = this.currentSpeed;
    }

    // Update player state class
    const player = document.getElementById('audio-player-bar');
    if (player) {
      player.classList.toggle('playing', this.isPlaying);
      player.classList.toggle('paused', this.isPaused);
    }
  }

  // Check if TTS is supported
  static isSupported() {
    return 'speechSynthesis' in window;
  }
}

// Create global instance
const ttsPlayer = new TextToSpeechPlayer();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    ttsPlayer.init();
  });
} else {
  ttsPlayer.init();
}

// Re-initialize when language changes
document.addEventListener('DOMContentLoaded', () => {
  // Watch for language changes
  const observer = new MutationObserver(() => {
    if (typeof languageSystem !== 'undefined') {
      const newLang = languageSystem.currentLanguage;
      if (newLang !== ttsPlayer.currentLanguage) {
        ttsPlayer.currentLanguage = newLang;
        ttsPlayer.textQueue = []; // Clear queue to re-extract with new language
        console.log('🌐 TTS language updated to:', newLang);
      }
    }
  });

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ['data-lang']
  });
});

// Global function to create and inject audio player bar
function createAudioPlayerBar() {
  if (!TextToSpeechPlayer.isSupported()) {
    console.warn('⚠️ Text-to-Speech not supported in this browser');
    return;
  }

  const playerHTML = `
    <div id="audio-player-bar" class="audio-player-bar">
      <div class="audio-player-container">
        <button id="tts-play-pause" class="tts-btn tts-btn-primary" aria-label="Play" title="Play">
          ▶️
        </button>
        <button id="tts-stop" class="tts-btn tts-btn-secondary" aria-label="Stop" title="Stop">
          ⏹️
        </button>
        <div class="speed-control">
          <label for="tts-speed" class="speed-label">Speed:</label>
          <select id="tts-speed" class="speed-select" aria-label="Playback speed">
            <option value="0.75">0.75x</option>
            <option value="1" selected>1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>
        </div>
      </div>
    </div>
  `;

  // Insert player at the top of the body
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = playerHTML;
  document.body.insertBefore(tempDiv.firstElementChild, document.body.firstChild);

  // Bind event listeners
  document.getElementById('tts-play-pause').addEventListener('click', () => {
    ttsPlayer.toggle();
  });

  document.getElementById('tts-stop').addEventListener('click', () => {
    ttsPlayer.stop();
  });

  document.getElementById('tts-speed').addEventListener('change', (e) => {
    ttsPlayer.setSpeed(parseFloat(e.target.value));
  });

  console.log('🎛️ Audio player bar created');
}

// Global function to create Listen button
function createListenButton(targetSelector, contentSelector = null) {
  if (!TextToSpeechPlayer.isSupported()) {
    return null;
  }

  const button = document.createElement('button');
  button.className = 'listen-button';
  button.innerHTML = '🔊 Listen';
  button.setAttribute('aria-label', 'Listen to this content');
  button.title = 'Listen to this content';

  button.addEventListener('click', () => {
    ttsPlayer.stop(); // Stop any existing playback
    ttsPlayer.textQueue = []; // Clear queue
    ttsPlayer.prepareText(contentSelector);
    ttsPlayer.play(contentSelector);
  });

  return button;
}
