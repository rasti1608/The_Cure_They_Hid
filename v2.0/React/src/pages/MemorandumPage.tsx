import { useLanguage } from '../context/LanguageContext';

const SECTIONS = [
  { id: 'whatThis', title: 'What This Is' },
  { id: 'truthBehind', title: 'The Truth Behind' },
  { id: 'howItBegan', title: 'How It Began' },
  { id: 'transformation', title: 'The Transformation' },
  { id: 'foodLies', title: 'The Food Lies' },
  { id: 'rage', title: 'The Rage' },
  { id: 'whyDeposition', title: 'Why This Deposition' },
  { id: 'whatsNext', title: "What's Next" },
  { id: 'closing', title: 'Closing Statement' },
];

export function MemorandumPage() {
  const { currentLanguage } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-orange-900/20 to-transparent">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="inline-block px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium mb-6">
            Official Document
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            The Cure They Hid
          </h1>
          <h2 className="text-xl md:text-2xl text-white/70 mb-6">
            A Memorandum of Health Transformation
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Viewing in: {currentLanguage.emoji} {currentLanguage.nativeName}
          </p>

          {/* Audio Player Placeholder */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-w-md mx-auto">
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-orange-500 hover:bg-orange-400 transition-colors flex items-center justify-center">
                <svg className="w-5 h-5 text-white ms-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <div className="flex-1">
                <div className="h-2 bg-white/10 rounded-full">
                  <div className="h-full w-0 bg-orange-500 rounded-full" />
                </div>
                <div className="flex justify-between text-xs text-white/50 mt-1">
                  <span>0:00</span>
                  <span>~15:00</span>
                </div>
              </div>
            </div>
            <p className="text-white/40 text-xs mt-2 text-center">
              Audio narration coming soon
            </p>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-8 px-4 bg-white/5 border-y border-white/10">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-lg font-semibold mb-4 text-center">Table of Contents</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {SECTIONS.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-3 py-1.5 bg-white/5 hover:bg-orange-500/20 text-white/70 hover:text-orange-400 rounded-lg text-sm transition-colors"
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
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6">
            <p className="text-white/80 text-sm leading-relaxed">
              <strong className="text-orange-400">Disclaimer:</strong> This is a personal testimony and not medical advice.
              The information shared here reflects one individual's experience and journey. Always consult with healthcare
              professionals before making any changes to your diet or lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          {SECTIONS.map((section, index) => (
            <article
              key={section.id}
              id={section.id}
              className="mb-12 scroll-mt-24"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold">{section.title}</h2>
              </div>
              <div className="ps-14">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <p className="text-white/60 italic">
                    Content for "{section.title}" section will be loaded from translation files.
                  </p>
                  <p className="text-white/40 text-sm mt-4">
                    This placeholder will be replaced with the actual translated content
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
              href="/"
              className="text-white/60 hover:text-white flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </a>
            <a
              href="/transcript"
              className="text-orange-400 hover:text-orange-300 flex items-center gap-2 transition-colors"
            >
              Read Transcript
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
