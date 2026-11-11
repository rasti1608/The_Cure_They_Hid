// Language Types
export type LanguageCode =
  | 'en' | 'sk' | 'de' | 'fr' | 'es' | 'it' | 'pt' | 'pl' | 'cs' | 'hu'
  | 'id' | 'ro' | 'uk' | 'ru' | 'zh' | 'kr' | 'ja' | 'nl' | 'tr' | 'bd'
  | 'ph' | 'vn' | 'ng' | 'ke' | 'th' | 'ar' | 'eg' | 'he' | 'ir' | 'pk';

export type RTLLanguageCode = 'ar' | 'eg' | 'he' | 'ir' | 'pk';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  emoji: string;
  flagImage?: string;
  isRTL: boolean;
  order: number;
}

// Content Structure Types (matching JSON structure from BRD)
export interface SiteContent {
  title: string;
  subtitle: string;
  description: string;
  copyright: string;
}

export interface NavContent {
  home: string;
  memorandum: string;
  transcript: string;
  exhibitA: string;
  exhibitB: string;
  exhibitC: string;
  exhibitD: string;
  language: string;
}

export interface ToxicDefinition {
  title: string;
  description: string;
}

export interface VideoSection {
  title: string;
  subtitle?: string;
  watchButton: string;
}

export interface ExhibitCard {
  title: string;
  description: string;
  viewButton: string;
  imageCount?: number;
}

export interface HomeContent {
  videoSection: VideoSection;
  exhibits: {
    a: ExhibitCard;
    b: ExhibitCard;
    c: ExhibitCard;
    d: ExhibitCard;
  };
  transcript: {
    title: string;
    description: string;
    readButton: string;
    listenButton: string;
  };
  feedback: {
    title: string;
    description: string;
  };
  doctorClips?: {
    title: string;
    subtitle: string;
    watchClip: string;
    fullVideo: string;
  };
  aiAssistant?: {
    title: string;
    placeholder: string;
    sendButton: string;
    disclaimer: string;
  };
}

// Memorandum Section Types
export interface MemorandumSection {
  id: string;
  title: string;
  content: string[];
  subsections?: {
    title: string;
    content: string[];
  }[];
}

export interface MemorandumContent {
  title: string;
  subtitle: string;
  disclaimer: string;
  sections: MemorandumSection[];
  listenButton: string;
  downloadButton?: string;
}

// Transcript Types
export interface TranscriptSection {
  id: string;
  title: string;
}

export interface TranscriptLyric {
  sectionId: string;
  lines: string[];
}

export interface TranscriptContent {
  title: string;
  subtitle: string;
  description: string;
  disclaimer: string;
  sections: TranscriptSection[];
  lyrics: TranscriptLyric[];
  listenButton: string;
}

// Exhibit Types
export interface ExhibitContent {
  title: string;
  subtitle: string;
  description: string;
  totalImages: number;
  categories?: string[];
  labels?: {
    loading: string;
    noImages: string;
    previous: string;
    next: string;
    of: string;
    close: string;
    zoom: string;
  };
}

export interface ExhibitImage {
  id: number;
  filename: string;
  category?: string;
  alt?: string;
  order: number;
}

// Full Translation Content
export interface TranslationContent {
  language: Language;
  content: {
    site: SiteContent;
    nav: NavContent;
    toxicDefinition: ToxicDefinition;
    home: HomeContent;
    memorandum: MemorandumContent;
    transcript: TranscriptContent;
    exhibits: {
      a: ExhibitContent;
      b: ExhibitContent;
      c: ExhibitContent;
      d: ExhibitContent;
    };
  };
}

// Doctor Clips Types
export interface DoctorClip {
  id: number;
  doctorName: string;
  clipTitle: string;
  description: string;
  videoFile: string;
  youtubeFullUrl: string;
  durationSeconds: number;
  topicTags: string[];
  thumbnailUrl?: string;
  displayOrder: number;
  isActive: boolean;
}

// Audio Player Types
export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: 0.75 | 1 | 1.25 | 1.5;
  volume: number;
  currentSection?: string;
}

export interface AudioFile {
  languageCode: LanguageCode;
  contentType: 'memorandum' | 'transcript';
  fileUrl: string;
  duration: number;
}

// AI Assistant Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: ChatSource[];
  isLoading?: boolean;
}

export interface ChatSource {
  type: 'video' | 'book' | 'site';
  title: string;
  url?: string;
  timestamp?: string;
  chapter?: string;
}

export interface AIChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
}

// Navigation Types
export type PageRoute =
  | '/'
  | '/memorandum'
  | '/transcript'
  | '/exhibit-a'
  | '/exhibit-b'
  | '/exhibit-c'
  | '/exhibit-d';

export interface NavItem {
  route: PageRoute;
  labelKey: keyof NavContent;
  icon?: string;
}

// Theme Types
export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  bgDark: string;
  bgCard: string;
  bgOverlay: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  redToxic: string;
  greenHealthy: string;
  blueInfo: string;
}
