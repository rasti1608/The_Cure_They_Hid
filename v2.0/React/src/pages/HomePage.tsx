import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

// Video clip placeholder data
const VIDEO_CLIPS = [
  {
    id: 1,
    doctor: 'Dr. Robert Lustig',
    topic: 'Sugar: The Bitter Truth',
    duration: '45 sec',
    tag: 'Fructose',
  },
  {
    id: 2,
    doctor: 'Dr. Ben Bikman',
    topic: 'Insulin Resistance Explained',
    duration: '60 sec',
    tag: 'Insulin',
  },
  {
    id: 3,
    doctor: 'Dr. Thomas Seyfried',
    topic: 'Cancer as Metabolic Disease',
    duration: '55 sec',
    tag: 'Cancer',
  },
  {
    id: 4,
    doctor: 'Dr. Mark Hyman',
    topic: 'Food is Medicine',
    duration: '40 sec',
    tag: 'Nutrition',
  },
  {
    id: 5,
    doctor: 'Casey Means',
    topic: 'Metabolic Health Crisis',
    duration: '50 sec',
    tag: 'Metabolism',
  },
];

// Audio snippet placeholder data
const AUDIO_SNIPPETS = [
  {
    id: 1,
    type: 'quote',
    title: '"The food industry doesn\'t sell food..."',
    source: 'Dr. Lustig',
    duration: '15 sec',
  },
  {
    id: 2,
    type: 'excerpt',
    title: 'Why insulin is the master hormone',
    source: 'Memorandum §4',
    duration: '30 sec',
  },
  {
    id: 3,
    type: 'quote',
    title: '"Cancer cells can only use glucose..."',
    source: 'Dr. Seyfried',
    duration: '20 sec',
  },
  {
    id: 4,
    type: 'excerpt',
    title: 'The transformation begins',
    source: 'Transcript v.3',
    duration: '45 sec',
  },
  {
    id: 5,
    type: 'quote',
    title: '"93% of Americans are metabolically ill"',
    source: 'Casey Means',
    duration: '12 sec',
  },
];

// Exhibit data
const EXHIBITS = [
  {
    code: 'A',
    title: 'Before Photos',
    description: 'Documentation of health state before transformation',
    count: 45,
    path: '/exhibit-a',
    color: 'red',
  },
  {
    code: 'B',
    title: 'After Photos',
    description: 'Visual evidence of health transformation',
    count: 32,
    path: '/exhibit-b',
    color: 'green',
  },
  {
    code: 'C',
    title: 'Food Evidence',
    description: 'Documentation of healing foods consumed',
    count: 958,
    path: '/exhibit-c',
    color: 'blue',
  },
  {
    code: 'D',
    title: 'Toxic Foods',
    description: 'Foods eliminated - the metabolic poisons',
    count: 323,
    path: '/exhibit-d',
    color: 'orange',
  },
];

// Video Clip Card Component
function VideoClipCard({ clip }: { clip: typeof VIDEO_CLIPS[0] }) {
  return (
    <div className="group relative p-4 rounded-xl bg-[#1a1a2e]/80 border border-orange-500/20 hover:border-orange-500/50 hover:bg-[#1a1a2e] transition-all duration-300 cursor-pointer">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl bg-orange-500/0 group-hover:bg-orange-500/5 transition-all duration-300" />
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(230,126,34,0.15)]" />

      <div className="relative">
        {/* Play icon placeholder */}
        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
          <svg className="w-4 h-4 text-orange-400 ms-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>

        {/* Tag */}
        <span className="inline-block px-2 py-0.5 text-[10px] font-medium bg-orange-500/20 text-orange-400/80 rounded mb-2">
          {clip.tag}
        </span>

        {/* Doctor name */}
        <h4 className="text-sm font-semibold text-white/90 group-hover:text-white mb-1 transition-colors">
          {clip.doctor}
        </h4>

        {/* Topic */}
        <p className="text-xs text-white/50 group-hover:text-white/70 mb-2 line-clamp-2 transition-colors">
          {clip.topic}
        </p>

        {/* Duration */}
        <span className="text-[10px] text-white/30 group-hover:text-white/50 transition-colors">
          {clip.duration}
        </span>
      </div>
    </div>
  );
}

// Audio Snippet Card Component
function AudioSnippetCard({ snippet }: { snippet: typeof AUDIO_SNIPPETS[0] }) {
  return (
    <div className="group relative p-4 rounded-xl bg-[#1a1a2e]/80 border border-orange-500/20 hover:border-orange-500/50 hover:bg-[#1a1a2e] transition-all duration-300 cursor-pointer">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-xl bg-orange-500/0 group-hover:bg-orange-500/5 transition-all duration-300" />
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(230,126,34,0.15)]" />

      <div className="relative">
        {/* Waveform placeholder */}
        <div className="flex items-center gap-0.5 h-6 mb-3">
          {[3, 5, 8, 4, 7, 3, 6, 4, 5, 3, 7, 5].map((h, i) => (
            <div
              key={i}
              className="w-1 bg-orange-500/30 group-hover:bg-orange-500/50 rounded-full transition-colors"
              style={{ height: `${h * 2.5}px` }}
            />
          ))}
        </div>

        {/* Type badge */}
        <span className="inline-block px-2 py-0.5 text-[10px] font-medium bg-white/10 text-white/50 rounded mb-2 uppercase tracking-wider">
          {snippet.type}
        </span>

        {/* Title */}
        <p className="text-xs text-white/70 group-hover:text-white/90 mb-2 line-clamp-2 italic transition-colors">
          {snippet.title}
        </p>

        {/* Source & Duration */}
        <div className="flex items-center justify-between text-[10px] text-white/30 group-hover:text-white/50 transition-colors">
          <span>{snippet.source}</span>
          <span>{snippet.duration}</span>
        </div>
      </div>
    </div>
  );
}

// Exhibit Card Component
function ExhibitCard({ exhibit }: { exhibit: typeof EXHIBITS[0] }) {
  const colorClasses = {
    red: 'from-red-600/20 to-red-900/20 hover:border-red-500/50',
    green: 'from-green-600/20 to-green-900/20 hover:border-green-500/50',
    blue: 'from-blue-600/20 to-blue-900/20 hover:border-blue-500/50',
    orange: 'from-orange-600/20 to-orange-900/20 hover:border-orange-500/50',
  };

  return (
    <Link
      to={exhibit.path}
      className={`group relative overflow-hidden rounded-xl bg-[#1a1a2e]/80 border border-white/10 transition-all duration-300 hover:scale-[1.02] ${colorClasses[exhibit.color as keyof typeof colorClasses]}`}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[exhibit.color as keyof typeof colorClasses].split(' ')[0]} ${colorClasses[exhibit.color as keyof typeof colorClasses].split(' ')[1]} opacity-50`} />

      <div className="relative p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-3xl font-bold text-white/15 group-hover:text-orange-400/30 transition-colors">
            {exhibit.code}
          </span>
          <span className="px-2 py-1 bg-white/10 rounded-full text-[10px] text-white/50">
            {exhibit.count} photos
          </span>
        </div>

        <h3 className="text-base font-semibold text-white/90 group-hover:text-white mb-1 transition-colors">
          Exhibit {exhibit.code}: {exhibit.title}
        </h3>

        <p className="text-xs text-white/50 group-hover:text-white/70 transition-colors">
          {exhibit.description}
        </p>

        {/* Arrow indicator */}
        <div className="mt-3 flex items-center text-orange-400/70 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          View Gallery
          <svg className="w-3 h-3 ms-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

export function HomePage() {
  const { currentLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0d0d1a] relative">
      {/* Subtle background texture/gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-orange-950/10 via-transparent to-purple-950/10 pointer-events-none" />
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Three Column Layout */}
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">

        {/* LEFT ZONE - Evidence in Motion (Video Clips) */}
        <aside className="w-full lg:w-[18%] lg:min-w-[200px] lg:max-w-[280px] p-4 lg:p-6 lg:border-r border-white/5 order-2 lg:order-1">
          <div className="lg:sticky lg:top-20">
            {/* Section Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <h2 className="text-xs font-semibold text-orange-400/80 uppercase tracking-widest">
                  Evidence in Motion
                </h2>
              </div>
              <p className="text-[10px] text-white/30">
                Expert testimonies that expose the truth
              </p>
            </div>

            {/* Video Clip Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {VIDEO_CLIPS.map((clip) => (
                <VideoClipCard key={clip.id} clip={clip} />
              ))}
            </div>

            {/* Coming Soon Badge */}
            <div className="mt-4 text-center">
              <span className="text-[10px] text-white/20 uppercase tracking-wider">
                Auto-cycling clips coming soon
              </span>
            </div>
          </div>
        </aside>

        {/* CENTER ZONE - Main Content */}
        <main className="flex-1 order-1 lg:order-2">
          {/* Hero Section */}
          <section className="relative py-16 lg:py-24 px-6 overflow-hidden">
            {/* Hero background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              {/* Main Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-transparent leading-tight">
                The Cure They Hid
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl lg:text-2xl text-white/60 mb-3 max-w-2xl mx-auto">
                A Personal Testimony of Health Transformation
              </p>

              {/* Tagline */}
              <p className="text-base lg:text-lg text-orange-400/90 italic mb-8 font-light">
                "This ain't a song, it's a goddamn deposition"
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <Link
                  to="/memorandum"
                  className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-500/30 hover:scale-105"
                >
                  <span className="relative z-10">Read The Memorandum</span>
                  <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-colors" />
                </Link>
                <Link
                  to="/transcript"
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 border border-white/20 hover:border-orange-500/50"
                >
                  The Transcript
                </Link>
              </div>

              {/* Language Indicator */}
              <p className="text-xs text-white/40">
                Viewing in:{' '}
                <span className="text-orange-400/80">
                  {currentLanguage.emoji} {currentLanguage.nativeName}
                </span>
              </p>
            </div>
          </section>

          {/* Exhibits Section */}
          <section className="px-6 pb-16">
            <div className="max-w-4xl mx-auto">
              {/* Section Header */}
              <div className="text-center mb-10">
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  The Evidence
                </h2>
                <p className="text-sm text-white/50 max-w-lg mx-auto">
                  Visual documentation of the transformation journey — before, after, what was eaten, and what was eliminated.
                </p>
              </div>

              {/* Exhibit Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXHIBITS.map((exhibit) => (
                  <ExhibitCard key={exhibit.code} exhibit={exhibit} />
                ))}
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="px-6 py-10 bg-white/[0.02] border-y border-white/5">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-orange-400 mb-1">1,358</div>
                  <div className="text-xs text-white/40">Total Photos</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-orange-400 mb-1">30+</div>
                  <div className="text-xs text-white/40">Languages</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-orange-400 mb-1">9</div>
                  <div className="text-xs text-white/40">Memorandum Sections</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-orange-400 mb-1">11</div>
                  <div className="text-xs text-white/40">Transcript Verses</div>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="px-6 py-16">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-xl lg:text-2xl font-bold text-white mb-3">
                Ready to Learn the Truth?
              </h2>
              <p className="text-sm text-white/50 mb-6">
                Start with the memorandum to understand the full story, or dive into the transcript for the powerful testimony.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/memorandum"
                  className="px-6 py-2.5 bg-orange-500/90 hover:bg-orange-500 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Start Reading
                </Link>
                <Link
                  to="/exhibit-c"
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-lg transition-colors border border-white/10"
                >
                  Browse Food Photos
                </Link>
              </div>
            </div>
          </section>
        </main>

        {/* RIGHT ZONE - The Truth You Can Hear (Audio Snippets) */}
        <aside className="w-full lg:w-[18%] lg:min-w-[200px] lg:max-w-[280px] p-4 lg:p-6 lg:border-l border-white/5 order-3">
          <div className="lg:sticky lg:top-20">
            {/* Section Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-orange-500/60" />
                <h2 className="text-xs font-semibold text-orange-400/80 uppercase tracking-widest">
                  The Truth You Can Hear
                </h2>
              </div>
              <p className="text-[10px] text-white/30">
                Audio snippets from the deposition
              </p>
            </div>

            {/* Audio Snippet Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {AUDIO_SNIPPETS.map((snippet) => (
                <AudioSnippetCard key={snippet.id} snippet={snippet} />
              ))}
            </div>

            {/* Coming Soon Badge */}
            <div className="mt-4 text-center">
              <span className="text-[10px] text-white/20 uppercase tracking-wider">
                Waveform animations coming soon
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
