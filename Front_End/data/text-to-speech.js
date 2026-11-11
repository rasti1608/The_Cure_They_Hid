// ElevenLabs Text-to-Speech System for TheCureTheyHid.com
// Replaces Web Speech API with high-quality ElevenLabs TTS
// Falls back to Web Speech API if ElevenLabs fails

/*
 * SECURITY WARNING:
 * API key is exposed in client-side code for MVP purposes.
 * In production, this should be moved to a backend proxy endpoint.
 *
 * Recommended: Create backend at /api/tts that proxies to ElevenLabs
 * with API key stored server-side and rate limiting implemented.
 */

// ElevenLabs Configuration
const ELEVENLABS_CONFIG = {
  apiKey: 'YOUR_ELEVENLABS_API_KEY',
  voiceId: 'JBFqnCBsd6RMkjVDRZzb', // Multilingual voice
  modelId: 'eleven_multilingual_v2',
  endpoint: 'https://api.elevenlabs.io/v1/text-to-speech'
};

// Supported languages for ElevenLabs TTS (22 languages supported by Multilingual v2)
const ELEVENLABS_SUPPORTED_LANGUAGES = [
  'en', // English
  'es', // Spanish
  'pl', // Polish
  'ru', // Russian
  'de', // German
  'fr', // French
  'pt', // Portuguese
  'it', // Italian
  'nl', // Dutch
  'hi', // Hindi
  'cs', // Czech
  'sk', // Slovak
  'ar', // Arabic
  'zh', // Chinese
  'ja', // Japanese
  'tr', // Turkish
  'id', // Indonesian
  'uk', // Ukrainian
  'ro', // Romanian
  'kr', // Korean
  'ph', // Filipino/Tagalog
  'eg'  // Arabic (Egyptian)
];

// Usage tracker for 30k character/month limit
class UsageTracker {
  constructor() {
    this.sessionUsage = parseInt(localStorage.getItem('tts_session_usage') || '0');
    this.monthlyLimit = 30000;
  }

  addUsage(charCount) {
    this.sessionUsage += charCount;
    localStorage.setItem('tts_session_usage', this.sessionUsage.toString());
    console.log(`📊 TTS Usage: ${this.sessionUsage}/${this.monthlyLimit} characters`);
  }

  getRemaining() {
    return this.monthlyLimit - this.sessionUsage;
  }

  warnIfLow() {
    const remaining = this.getRemaining();
    if (remaining < 5000) {
      console.warn(`⚠️ Only ${remaining} characters remaining this session`);
      return true;
    }
    return false;
  }

  canUse(charCount) {
    return this.sessionUsage + charCount <= this.monthlyLimit;
  }

  reset() {
    this.sessionUsage = 0;
    localStorage.setItem('tts_session_usage', '0');
  }
}

// Main TTS Player Class
class ElevenLabsTTSPlayer {
  constructor() {
    this.currentLanguage = 'en';
    this.currentSpeed = 1.0;
    this.isPlaying = false;
    this.isPaused = false;
    this.textQueue = [];
    this.audioElement = null;
    this.usageTracker = new UsageTracker();

    // Chunking support for long text
    this.chunks = [];
    this.currentChunkIndex = 0;
    this.totalChunks = 0;
    this.isChunkedPlayback = false;
    this.shouldStopChunks = false;

    // Web Speech API fallback
    this.synthesis = window.speechSynthesis;
    this.utterance = null;
    this.usingWebSpeech = false;

    // Web Speech language mapping
    this.webSpeechLanguageMap = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'it': 'it-IT',
      'pt': 'pt-PT',
      'ru': 'ru-RU',
      'ar': 'ar-SA',
      'zh': 'zh-CN',
      'ja': 'ja-JP',
      'ko': 'ko-KR',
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
      'id': 'id-ID'
    };
  }

  // Initialize TTS with current language
  init(languageCode = null) {
    if (languageCode) {
      this.currentLanguage = languageCode;
    } else if (typeof languageSystem !== 'undefined') {
      this.currentLanguage = languageSystem.currentLanguage || 'en';
    } else {
      this.currentLanguage = localStorage.getItem('preferredLanguage') || 'en';
    }

    console.log('🎙️ ElevenLabs TTS initialized with language:', this.currentLanguage);
    console.log('🌐 Language supported:', this.isLanguageSupported() ? 'Yes' : 'No (Web Speech fallback)');
    return this;
  }

  // Check if current language is supported by ElevenLabs
  isLanguageSupported(langCode = null) {
    const lang = langCode || this.currentLanguage;
    return ELEVENLABS_SUPPORTED_LANGUAGES.includes(lang);
  }

  // Determine if player should be visible
  shouldShowPlayer() {
    // Show player for ElevenLabs supported languages
    // For unsupported languages, completely hide (no Web Speech option)
    return this.isLanguageSupported();
  }

  // Extract clean text from content areas
  extractTextContent(contentSelector = '#content-sections, #lyrics-content, .content-container, .lyrics-container') {
    const textParts = [];
    const contentAreas = document.querySelectorAll(contentSelector);

    if (contentAreas.length === 0) {
      console.warn('⚠️ No content areas found with selector:', contentSelector);
      return [];
    }

    contentAreas.forEach(area => {
      const clone = area.cloneNode(true);

      // Remove elements we don't want to read
      const skipSelectors = [
        'nav', 'button', '.back-to-main', '.back-to-main-top',
        'script', 'style', '.audio-player', '.integrated-audio-player',
        '.controls', '.nav-button', '.language-selector', '.footer',
        '[data-no-speak]', '.disclaimer-box', '.listen-button'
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

  // Clean text for TTS (remove HTML, normalize)
  cleanTextForTTS(textArray) {
    return textArray.map(text => {
      // Remove HTML tags
      text = text.replace(/<[^>]*>/g, '');

      // Normalize quotes
      text = text.replace(/[""]/g, '"');
      text = text.replace(/['']/g, "'");

      // Remove excessive whitespace
      text = text.replace(/\s+/g, ' ');

      // Trim
      text = text.trim();

      return text;
    }).filter(text => text.length > 0);
  }

  // Split text into chunks at sentence boundaries
  chunkTextBySentences(text, maxChars = 1500) {
    const chunks = [];

    // Split into sentences (at . ! ? followed by space or end)
    const sentenceRegex = /([^.!?]+[.!?]+(?:\s|$))/g;
    const sentences = text.match(sentenceRegex) || [text];

    let currentChunk = '';

    for (const sentence of sentences) {
      const trimmedSentence = sentence.trim();

      // If single sentence is longer than maxChars, split it by words
      if (trimmedSentence.length > maxChars) {
        // Save current chunk if exists
        if (currentChunk.length > 0) {
          chunks.push(currentChunk.trim());
          currentChunk = '';
        }

        // Split long sentence by words
        const words = trimmedSentence.split(' ');
        let wordChunk = '';

        for (const word of words) {
          if ((wordChunk + ' ' + word).length > maxChars && wordChunk.length > 0) {
            chunks.push(wordChunk.trim());
            wordChunk = word;
          } else {
            wordChunk += (wordChunk.length > 0 ? ' ' : '') + word;
          }
        }

        if (wordChunk.length > 0) {
          chunks.push(wordChunk.trim());
        }
        continue;
      }

      // Check if adding this sentence would exceed maxChars
      if ((currentChunk + ' ' + trimmedSentence).length > maxChars && currentChunk.length > 0) {
        // Save current chunk and start new one
        chunks.push(currentChunk.trim());
        currentChunk = trimmedSentence;
      } else {
        // Add sentence to current chunk
        currentChunk += (currentChunk.length > 0 ? ' ' : '') + trimmedSentence;
      }
    }

    // Add final chunk if exists
    if (currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
    }

    console.log(`📄 Text split into ${chunks.length} chunks`);
    chunks.forEach((chunk, i) => {
      console.log(`  Chunk ${i + 1}: ${chunk.length} chars`);
    });

    return chunks;
  }

  // Prepare text for speech
  prepareText(customSelector = null) {
    const selector = customSelector || '#content-sections, #lyrics-content, .content-container, .lyrics-container';
    const rawText = this.extractTextContent(selector);
    this.textQueue = this.cleanTextForTTS(rawText);

    console.log('📝 Prepared', this.textQueue.length, 'text segments for TTS');
    return this.textQueue.length;
  }

  // Count total characters
  countCharacters() {
    const fullText = this.textQueue.join(' ');
    return fullText.length;
  }

  // Fetch audio from ElevenLabs API
  async fetchAudioFromElevenLabs(text) {
    try {
      console.log('🔊 Fetching audio from ElevenLabs...', text.substring(0, 50) + '...');

      const response = await fetch(
        `${ELEVENLABS_CONFIG.endpoint}/${ELEVENLABS_CONFIG.voiceId}`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': ELEVENLABS_CONFIG.apiKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            text: text,
            model_id: ELEVENLABS_CONFIG.modelId,
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75
            }
          })
        }
      );

      if (!response.ok) {
        let errorMsg = `ElevenLabs API error: ${response.status}`;

        switch (response.status) {
          case 401:
            errorMsg = 'Invalid API key';
            break;
          case 429:
            errorMsg = 'Rate limit exceeded';
            break;
          case 500:
            errorMsg = 'ElevenLabs server error';
            break;
        }

        throw new Error(errorMsg);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      console.log('✅ Audio fetched successfully');
      return audioUrl;

    } catch (error) {
      console.error('❌ ElevenLabs API failed:', error);
      return null;
    }
  }

  // Play text in chunks sequentially
  async playInChunks(chunks) {
    this.isChunkedPlayback = true;
    this.shouldStopChunks = false;
    this.chunks = chunks;
    this.totalChunks = chunks.length;

    console.log(`🎵 Starting chunked playback: ${this.totalChunks} chunks`);

    for (let i = 0; i < chunks.length; i++) {
      // Check if stop was requested
      if (this.shouldStopChunks) {
        console.log('⏹️ Chunked playback stopped by user');
        this.stop();
        return;
      }

      this.currentChunkIndex = i;
      const chunk = chunks[i];

      console.log(`🎵 Playing chunk ${i + 1}/${this.totalChunks} (${chunk.length} chars)`);

      // Update UI - Loading
      this.updateUI('loading', `Loading part ${i + 1} of ${this.totalChunks}...`);

      // Fetch audio for this chunk
      const audioUrl = await this.fetchAudioFromElevenLabs(chunk);

      if (!audioUrl) {
        console.error(`❌ Failed to fetch chunk ${i + 1}, falling back to Web Speech`);
        this.fallbackToWebSpeech();
        return;
      }

      // Track usage
      this.usageTracker.addUsage(chunk.length);

      // Create audio element
      this.audioElement = new Audio(audioUrl);
      this.audioElement.playbackRate = this.currentSpeed;

      // Update UI - Playing
      this.updateUI('playing', `Playing part ${i + 1} of ${this.totalChunks}...`);

      // Wait for this chunk to finish playing
      await new Promise((resolve, reject) => {
        this.audioElement.onended = () => {
          console.log(`✅ Chunk ${i + 1} completed`);
          resolve();
        };

        this.audioElement.onerror = (e) => {
          console.error(`❌ Chunk ${i + 1} playback error:`, e);
          reject(e);
        };

        // Handle pause
        this.audioElement.onpause = () => {
          if (!this.audioElement.ended && !this.shouldStopChunks) {
            this.isPaused = true;
            this.isPlaying = false;
            this.updateUI('paused', `Paused on part ${i + 1} of ${this.totalChunks}`);
          }
        };

        // Handle resume
        this.audioElement.onplay = () => {
          this.isPlaying = true;
          this.isPaused = false;
          this.updateUI('playing', `Playing part ${i + 1} of ${this.totalChunks}...`);
        };

        // Start playback
        this.audioElement.play().catch(reject);
      }).catch(error => {
        console.error('❌ Chunk playback failed:', error);
        this.fallbackToWebSpeech();
        return;
      });

      // Check again after chunk finishes
      if (this.shouldStopChunks) {
        console.log('⏹️ Chunked playback stopped after chunk completion');
        this.stop();
        return;
      }
    }

    // All chunks completed
    console.log('🎉 All chunks played successfully');
    this.stop();
    this.updateUI('stopped', 'Finished');
  }

  // Play text-to-speech
  async play(customSelector = null) {
    // Check language support
    if (!this.shouldShowPlayer()) {
      console.warn('⚠️ Language not supported by ElevenLabs');
      this.hidePlayer();
      return;
    }

    // If paused, resume
    if (this.isPaused && this.audioElement) {
      this.audioElement.play();
      this.isPlaying = true;
      this.isPaused = false;
      this.updateUI('playing');
      console.log('▶️ Resumed playback');
      return;
    }

    // Stop any existing playback
    this.stop();

    // Prepare text if not already done
    if (this.textQueue.length === 0) {
      const count = this.prepareText(customSelector);
      if (count === 0) {
        console.warn('⚠️ No text content found to read');
        this.updateUI('error', 'No content found');
        return;
      }
    }

    // Get full text
    const fullText = this.textQueue.join('\n\n');
    const charCount = fullText.length;

    console.log(`📊 Content: ${charCount} characters`);

    // Check usage limits
    if (!this.usageTracker.canUse(charCount)) {
      const remaining = this.usageTracker.getRemaining();
      console.error(`❌ Character limit exceeded. Remaining: ${remaining}`);
      this.updateUI('error', `Monthly limit reached (${remaining} chars left)`);

      // Offer Web Speech fallback
      if (confirm('Monthly character limit reached. Use backup voice instead?')) {
        this.fallbackToWebSpeech();
      }
      return;
    }

    // Warn if approaching limit
    if (this.usageTracker.warnIfLow()) {
      const remaining = this.usageTracker.getRemaining();
      this.updateUI('warning', `Approaching limit: ${remaining} chars left`);
    }

    // Check if text needs chunking (ElevenLabs limit ~1500 chars to be safe)
    if (charCount > 1500) {
      console.log('📄 Text is long, using chunked playback');
      const chunks = this.chunkTextBySentences(fullText, 1500);
      await this.playInChunks(chunks);
      return;
    }

    // Show loading state
    this.updateUI('loading', 'Loading audio...');

    // Fetch audio from ElevenLabs
    const audioUrl = await this.fetchAudioFromElevenLabs(fullText);

    if (audioUrl) {
      // ElevenLabs success
      this.usingWebSpeech = false;
      this.audioElement = new Audio(audioUrl);

      // Track usage
      this.usageTracker.addUsage(charCount);

      // Set playback rate if speed control is available
      // Note: HTML5 Audio supports playbackRate
      this.audioElement.playbackRate = this.currentSpeed;

      // Handle events
      this.audioElement.onplay = () => {
        this.isPlaying = true;
        this.isPaused = false;
        this.updateUI('playing', 'Playing...');
      };

      this.audioElement.onpause = () => {
        if (!this.audioElement.ended) {
          this.isPaused = true;
          this.isPlaying = false;
          this.updateUI('paused', 'Paused');
        }
      };

      this.audioElement.onended = () => {
        this.stop();
        this.updateUI('stopped', 'Finished');
      };

      this.audioElement.onerror = (e) => {
        console.error('❌ Audio playback error:', e);
        this.updateUI('error', 'Playback failed');

        // Fallback to Web Speech
        this.fallbackToWebSpeech();
      };

      // Start playback
      try {
        await this.audioElement.play();
        console.log('▶️ Playing with ElevenLabs voice');
      } catch (error) {
        console.error('❌ Playback failed:', error);
        this.updateUI('error', 'Playback failed');
        this.fallbackToWebSpeech();
      }

    } else {
      // ElevenLabs failed, fallback to Web Speech
      this.fallbackToWebSpeech();
    }
  }

  // Pause playback
  pause() {
    if (this.isPlaying && !this.isPaused) {
      if (this.audioElement && !this.usingWebSpeech) {
        this.audioElement.pause();
      } else if (this.synthesis && this.usingWebSpeech) {
        this.synthesis.pause();
      }

      this.isPlaying = false;
      this.isPaused = true;
      this.updateUI('paused', 'Paused');
      console.log('⏸️ Paused');
    }
  }

  // Stop playback completely
  stop() {
    // Stop chunked playback if active
    if (this.isChunkedPlayback) {
      this.shouldStopChunks = true;
      this.isChunkedPlayback = false;
      this.chunks = [];
      this.currentChunkIndex = 0;
      this.totalChunks = 0;
    }

    // Stop ElevenLabs audio
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.audioElement = null;
    }

    // Stop Web Speech
    if (this.synthesis) {
      this.synthesis.cancel();
    }

    // Reset state
    this.isPlaying = false;
    this.isPaused = false;
    this.usingWebSpeech = false;

    this.updateUI('stopped', 'Stopped');
    console.log('⏹️ Stopped');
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

    if (this.audioElement && !this.usingWebSpeech) {
      this.audioElement.playbackRate = speed;
      console.log('⚡ Speed set to:', speed + 'x (HTML5 Audio)');
    } else if (this.usingWebSpeech) {
      // For Web Speech, need to restart with new speed
      const wasPlaying = this.isPlaying;
      if (wasPlaying) {
        this.stop();
        setTimeout(() => this.play(), 100);
      }
      console.log('⚡ Speed set to:', speed + 'x (Web Speech - requires restart)');
    }

    this.updateUI();
  }

  // Fallback to Web Speech API
  fallbackToWebSpeech() {
    console.log('🔄 Falling back to Web Speech API');
    this.usingWebSpeech = true;
    this.updateUI('loading', 'Using backup voice...');

    if (this.textQueue.length === 0) {
      console.warn('⚠️ No text to speak');
      return;
    }

    // Get voice for current language
    const voices = this.synthesis.getVoices();
    const langCode = this.webSpeechLanguageMap[this.currentLanguage] || 'en-US';
    const voice = voices.find(v => v.lang === langCode) || voices.find(v => v.default);

    // Create utterance
    const text = this.textQueue.join('\n\n');
    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.rate = this.currentSpeed;
    this.utterance.pitch = 1.0;
    this.utterance.volume = 1.0;

    if (voice) {
      this.utterance.voice = voice;
      this.utterance.lang = voice.lang;
    } else {
      this.utterance.lang = langCode;
    }

    // Handle events
    this.utterance.onstart = () => {
      this.isPlaying = true;
      this.isPaused = false;
      this.updateUI('playing', 'Playing (backup voice)...');
    };

    this.utterance.onend = () => {
      this.stop();
      this.updateUI('stopped', 'Finished');
    };

    this.utterance.onerror = (event) => {
      console.error('❌ Web Speech error:', event.error);
      this.updateUI('error', 'Playback failed');
    };

    // Speak
    this.synthesis.speak(this.utterance);
    console.log('▶️ Playing with Web Speech API (fallback)');
  }

  // Update UI elements
  updateUI(state = null, statusMessage = null) {
    // Update play/pause button
    const playBtn = document.getElementById('tts-play-pause');
    const indexPlayBtn = document.getElementById('index-tts-play-pause');

    if (playBtn) {
      if (this.isPlaying) {
        playBtn.textContent = '⏸';
        playBtn.setAttribute('aria-label', 'Pause');
        playBtn.title = 'Pause';
      } else {
        playBtn.textContent = '▶';
        playBtn.setAttribute('aria-label', 'Play');
        playBtn.title = 'Play';
      }
    }

    if (indexPlayBtn) {
      if (this.isPlaying) {
        indexPlayBtn.textContent = '⏸';
      } else {
        indexPlayBtn.textContent = '▶';
      }
    }

    // Update speed selector
    const speedSelect = document.getElementById('tts-speed');
    const indexSpeedSelect = document.getElementById('index-tts-speed');

    if (speedSelect) {
      speedSelect.value = this.currentSpeed;
    }

    if (indexSpeedSelect) {
      indexSpeedSelect.value = this.currentSpeed;
    }

    // Update status message
    if (statusMessage) {
      const status = document.getElementById('playback-status');
      const indexStatus = document.getElementById('index-playback-status');

      if (status) {
        status.textContent = statusMessage;

        // Color code based on state
        if (state === 'error') {
          status.style.color = '#e74c3c';
        } else if (state === 'warning') {
          status.style.color = '#f39c12';
        } else if (state === 'loading') {
          status.style.color = '#3498db';
        } else {
          status.style.color = 'rgba(255, 255, 255, 0.9)';
        }
      }

      if (indexStatus) {
        indexStatus.textContent = statusMessage;
        if (state === 'error') {
          indexStatus.style.color = '#e74c3c';
        } else if (state === 'warning') {
          indexStatus.style.color = '#f39c12';
        } else if (state === 'loading') {
          indexStatus.style.color = '#3498db';
        } else {
          indexStatus.style.color = 'rgba(255, 255, 255, 0.9)';
        }
      }
    }
  }

  // Show player
  showPlayer() {
    const player = document.getElementById('integrated-audio-player');
    if (player) player.style.display = 'flex';

    const indexPlayer = document.getElementById('index-audio-player');
    if (indexPlayer) indexPlayer.style.display = 'flex';

    console.log('👁️ Player shown');
  }

  // Hide player
  hidePlayer() {
    const player = document.getElementById('integrated-audio-player');
    if (player) player.style.display = 'none';

    const indexPlayer = document.getElementById('index-audio-player');
    if (indexPlayer) indexPlayer.style.display = 'none';

    console.log('🙈 Player hidden');
  }

  // Handle language change
  onLanguageChange(newLanguage) {
    this.currentLanguage = newLanguage;

    console.log('🌐 Language changed to:', newLanguage);

    // Stop any playing audio
    this.stop();

    // Clear queue to re-extract with new language
    this.textQueue = [];

    // Check if new language is supported
    if (this.shouldShowPlayer()) {
      this.showPlayer();
      console.log('✅ Language supported - player visible');
    } else {
      this.hidePlayer();
      console.log('❌ Language not supported - player hidden');
    }
  }

  // Play custom text (for index page)
  async playText(text) {
    // Stop any existing playback
    this.stop();

    const charCount = text.length;
    console.log(`📊 Custom text: ${charCount} characters`);

    // Check usage limits
    if (!this.usageTracker.canUse(charCount)) {
      const remaining = this.usageTracker.getRemaining();
      console.error(`❌ Character limit exceeded. Remaining: ${remaining}`);
      this.updateUI('error', `Monthly limit reached (${remaining} chars left)`);

      // Offer Web Speech fallback
      if (confirm('Monthly character limit reached. Use backup voice instead?')) {
        this.textQueue = this.cleanTextForTTS([text]);
        this.fallbackToWebSpeech();
      }
      return;
    }

    // Check if text needs chunking
    if (charCount > 1500) {
      console.log('📄 Text is long, using chunked playback');
      const chunks = this.chunkTextBySentences(text, 1500);
      await this.playInChunks(chunks);
    } else {
      // Normal playback for short text
      this.textQueue = this.cleanTextForTTS([text]);
      await this.play();
    }
  }

  // Check if TTS is supported
  static isSupported() {
    return true; // Always supported (ElevenLabs or Web Speech)
  }
}

// Create global instance
const ttsPlayer = new ElevenLabsTTSPlayer();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    ttsPlayer.init();
  });
} else {
  ttsPlayer.init();
}

// Watch for language changes
document.addEventListener('DOMContentLoaded', () => {
  const observer = new MutationObserver(() => {
    if (typeof languageSystem !== 'undefined') {
      const newLang = languageSystem.currentLanguage;
      if (newLang !== ttsPlayer.currentLanguage) {
        ttsPlayer.onLanguageChange(newLang);
      }
    }
  });

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ['data-lang']
  });
});

// Global function to create integrated audio player
function createIntegratedAudioPlayer() {
  // Check if language is supported
  if (!ttsPlayer.shouldShowPlayer()) {
    console.log('🙈 Language not supported - player not created');
    return;
  }

  const playerHTML = `
    <div id="integrated-audio-player" class="integrated-audio-player">
      <button id="tts-play-pause" class="tts-btn tts-btn-primary" aria-label="Play" title="Play">
        ▶
      </button>
      <button id="tts-stop" class="tts-btn tts-btn-secondary" aria-label="Stop" title="Stop">
        ⏹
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
      <div class="playback-status" id="playback-status">
        Ready to play
      </div>
    </div>
  `;

  // Find the header element
  const header = document.querySelector('.header');
  if (!header) {
    console.warn('⚠️ Could not find .header element');
    return;
  }

  // Insert player after header
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = playerHTML;
  header.insertAdjacentElement('afterend', tempDiv.firstElementChild);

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

  console.log('🎛️ Integrated audio player created');
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ElevenLabsTTSPlayer, ttsPlayer };
}
