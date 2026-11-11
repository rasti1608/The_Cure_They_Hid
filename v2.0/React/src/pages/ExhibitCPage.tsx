import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function ExhibitCPage() {
  const { currentLanguage } = useLanguage();

  const totalCount = 958;
  const perPage = 50;
  const displayCount = Math.min(perPage, totalCount);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-blue-900/20 to-transparent">
        <div className="container mx-auto max-w-6xl text-center">
          <span className="inline-block px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-6">
            Evidence Documentation
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Exhibit C: Food Evidence
          </h1>
          <p className="text-xl text-white/70 mb-4">
            Documentation of Healing Foods Consumed
          </p>
          <p className="text-white/50 text-sm mb-4">
            Viewing in: {currentLanguage.emoji} {currentLanguage.nativeName}
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <span className="px-3 py-1 bg-white/10 rounded-full text-white/60">
              {totalCount} photos
            </span>
            <span className="px-3 py-1 bg-blue-500/20 rounded-full text-blue-400">
              Showing {displayCount} per page
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Navigation */}
      <section className="py-4 px-4 bg-white/5 border-y border-white/10 sticky top-16 z-30 backdrop-blur-md">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex gap-2">
              <Link
                to="/exhibit-a"
                className="px-4 py-2 bg-white/5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-colors"
              >
                Exhibit A
              </Link>
              <Link
                to="/exhibit-b"
                className="px-4 py-2 bg-white/5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-colors"
              >
                Exhibit B
              </Link>
              <Link
                to="/exhibit-c"
                className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-medium"
              >
                Exhibit C
              </Link>
              <Link
                to="/exhibit-d"
                className="px-4 py-2 bg-white/5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-colors"
              >
                Exhibit D
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 bg-white/10 text-white/60 rounded-lg text-sm disabled:opacity-50" disabled>
                Previous
              </button>
              <span className="text-white/40 text-sm">Page 1 of {Math.ceil(totalCount / perPage)}</span>
              <button className="px-3 py-1.5 bg-white/10 text-white hover:bg-white/20 rounded-lg text-sm transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: displayCount }, (_, i) => (
              <div
                key={i}
                className="aspect-square bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer group overflow-hidden"
              >
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/20 to-transparent">
                  <div className="text-center">
                    <svg className="w-8 h-8 text-white/20 mx-auto mb-2 group-hover:text-blue-400/40 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-white/30 text-xs">Photo {i + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-center items-center gap-2 flex-wrap">
            <button className="px-4 py-2 bg-white/10 text-white/60 rounded-lg text-sm disabled:opacity-50" disabled>
              Previous
            </button>
            {[1, 2, 3, '...', Math.ceil(totalCount / perPage)].map((page, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  page === 1
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                }`}
                disabled={page === '...'}
              >
                {page}
              </button>
            ))}
            <button className="px-4 py-2 bg-white/10 text-white hover:bg-white/20 rounded-lg text-sm transition-colors">
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 px-4 bg-white/5 border-t border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-400 mb-2">About This Exhibit</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Exhibit C is a comprehensive photographic record of the foods consumed during the health transformation.
              These {totalCount} photos document real meals - whole foods, properly prepared, consumed over months of
              the healing journey. This isn't a curated "diet plan" - it's raw evidence of what actual nourishment looks like.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-8 px-4 border-t border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-center">
            <Link
              to="/exhibit-b"
              className="text-white/60 hover:text-white flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              After Photos
            </Link>
            <Link
              to="/exhibit-d"
              className="text-orange-400 hover:text-orange-300 flex items-center gap-2 transition-colors"
            >
              View Toxic Foods
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
