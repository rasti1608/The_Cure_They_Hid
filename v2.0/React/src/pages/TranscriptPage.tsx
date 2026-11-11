import { useLanguage } from '../context/LanguageContext';

const SECTIONS = [
  { id: 'doctorsCut', title: "The Doctor's Cut" },
  { id: 'primaryEvidence', title: 'Primary Evidence' },
  { id: 'declaration', title: 'The Declaration' },
  { id: 'cancerTestimony', title: 'Cancer Testimony' },
  { id: 'politicalChallenge', title: 'Political Challenge' },
  { id: 'finalDeclaration', title: 'Final Declaration' },
  { id: 'closingStatement', title: 'Closing Statement' },
  { id: 'extendedEvidence', title: 'Extended Evidence' },
  { id: 'systemicCorruption', title: 'Systemic Corruption' },
  { id: 'callToAwakening', title: 'Call to Awakening' },
  { id: 'finalEvidence', title: 'Final Evidence' },
];

export function TranscriptPage() {
  const { currentLanguage } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="inline-block px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium mb-6">
            The Deposition
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            The Transcript
          </h1>
          <h2 className="text-xl md:text-2xl text-white/70 mb-6">
            A Lyrical Testimony of Truth
          </h2>
          <p className="text-white/60 italic max-w-2xl mx-auto mb-6">
            "This ain't a song, it's a goddamn deposition"
          </p>
          <p className="text-white/50 text-sm mb-8">
            Viewing in: {currentLanguage.emoji} {currentLanguage.nativeName}
          </p>

          {/* Audio Player Placeholder */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-w-md mx-auto">
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-purple-500 hover:bg-purple-400 transition-colors flex items-center justify-center">
                <svg className="w-5 h-5 text-white ms-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <div className="flex-1">
                <div className="h-2 bg-white/10 rounded-full">
                  <div className="h-full w-0 bg-purple-500 rounded-full" />
                </div>
                <div className="flex justify-between text-xs text-white/50 mt-1">
                  <span>0:00</span>
                  <span>~8:00</span>
                </div>
              </div>
            </div>
            <p className="text-white/40 text-xs mt-2 text-center">
              Audio narration coming soon
            </p>
          </div>
        </div>
      </section>

      {/* Section Navigation */}
      <section className="py-6 px-4 bg-white/5 border-y border-white/10 overflow-x-auto">
        <div className="container mx-auto max-w-6xl">
          <div className="flex gap-2 min-w-max justify-center">
            {SECTIONS.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-3 py-1.5 bg-white/5 hover:bg-purple-500/20 text-white/70 hover:text-purple-400 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
              >
                {index + 1}. {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6">
            <p className="text-white/80 text-sm leading-relaxed">
              <strong className="text-purple-400">Note:</strong> This transcript is a lyrical adaptation of the health transformation
              testimony. It presents the same truths in a more visceral, emotional format. The content is intended to provoke
              thought and inspire action, not to provide medical advice.
            </p>
          </div>
        </div>
      </section>

      {/* Lyrics Sections */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          {SECTIONS.map((section, index) => (
            <article
              key={section.id}
              id={section.id}
              className="mb-16 scroll-mt-24"
            >
              <div className="text-center mb-8">
                <span className="inline-block w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm font-bold leading-8 mb-2">
                  {index + 1}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold">{section.title}</h2>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-8">
                <div className="text-center space-y-4">
                  <p className="text-white/60 italic leading-relaxed">
                    Verse content for "{section.title}" will be loaded from translation files.
                  </p>
                  <div className="py-8 border-y border-white/10 my-4">
                    <p className="text-white/30 text-sm">
                      [Lyrics placeholder - actual translated lyrics will appear here]
                    </p>
                  </div>
                  <p className="text-white/40 text-xs">
                    This placeholder will be replaced with the actual translated lyrics
                    when the translation system is connected.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-8 px-4 bg-white/5 border-t border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-center">
            <a
              href="/memorandum"
              className="text-white/60 hover:text-white flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Read Memorandum
            </a>
            <a
              href="/exhibit-a"
              className="text-purple-400 hover:text-purple-300 flex items-center gap-2 transition-colors"
            >
              View Evidence
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
