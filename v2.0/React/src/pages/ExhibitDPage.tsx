import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = [
  'Processed Foods',
  'Sugary Drinks',
  'Refined Grains',
  'Seed Oils',
  'Fast Food',
  'Snacks & Candy',
  'Breakfast Cereals',
  'Processed Meats',
];

export function ExhibitDPage() {
  const { currentLanguage } = useLanguage();

  const totalCount = 323;
  const perPage = 50;
  const displayCount = Math.min(perPage, totalCount);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-orange-900/20 to-transparent">
        <div className="container mx-auto max-w-6xl text-center">
          <span className="inline-block px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium mb-6">
            Evidence Documentation
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Exhibit D: Toxic Foods
          </h1>
          <p className="text-xl text-white/70 mb-4">
            Foods Eliminated - The Metabolic Poisons
          </p>
          <p className="text-white/50 text-sm mb-4">
            Viewing in: {currentLanguage.emoji} {currentLanguage.nativeName}
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <span className="px-3 py-1 bg-white/10 rounded-full text-white/60">
              {totalCount} photos
            </span>
            <span className="px-3 py-1 bg-orange-500/20 rounded-full text-orange-400">
              {CATEGORIES.length} categories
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
                className="px-4 py-2 bg-white/5 text-white/60 hover:text-white rounded-lg text-sm font-medium transition-colors"
              >
                Exhibit C
              </Link>
              <Link
                to="/exhibit-d"
                className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg text-sm font-medium"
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

      {/* Category Filter */}
      <section className="py-4 px-4 bg-white/3">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 justify-center">
            <button className="px-3 py-1.5 bg-orange-500/20 text-orange-400 rounded-lg text-sm font-medium">
              All Categories
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className="px-3 py-1.5 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="py-4 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="text-red-400 font-semibold text-sm">These Are NOT Food</p>
              <p className="text-white/60 text-sm">
                These products are metabolic poisons disguised as food. They drive inflammation, insulin resistance, and chronic disease.
              </p>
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
                className="aspect-square bg-white/5 rounded-xl border border-white/10 hover:border-orange-500/50 transition-colors cursor-pointer group overflow-hidden relative"
              >
                <div className="absolute top-2 end-2 z-10">
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-900/20 to-red-900/20">
                  <div className="text-center">
                    <svg className="w-8 h-8 text-white/20 mx-auto mb-2 group-hover:text-orange-400/40 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                    ? 'bg-orange-500 text-white'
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
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-orange-400 mb-2">About This Exhibit</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Exhibit D documents the {totalCount} products that were completely eliminated from the diet.
              These ultra-processed foods, loaded with sugar, seed oils, and chemical additives, are the
              root cause of metabolic dysfunction. Every item shown here was once consumed regularly -
              now they're evidence in this deposition against the food industry.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-8 px-4 border-t border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-center">
            <Link
              to="/exhibit-c"
              className="text-white/60 hover:text-white flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Food Evidence
            </Link>
            <Link
              to="/"
              className="text-orange-400 hover:text-orange-300 flex items-center gap-2 transition-colors"
            >
              Back to Home
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
