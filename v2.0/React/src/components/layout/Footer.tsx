import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d1a] border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 text-white mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center font-bold text-lg">
                TC
              </div>
              <span className="text-xl font-bold">The Cure They Hid</span>
            </Link>
            <p className="text-white/60 text-sm max-w-md">
              A personal testimony of health transformation through understanding metabolic health,
              the truth about food, and the courage to question everything.
            </p>
            <p className="text-white/40 text-xs mt-4">
              "This ain't a song, it's a goddamn deposition"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/memorandum" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  The Memorandum
                </Link>
              </li>
              <li>
                <Link to="/transcript" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  The Transcript
                </Link>
              </li>
              <li>
                <Link to="/exhibit-a" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  Before Photos
                </Link>
              </li>
              <li>
                <Link to="/exhibit-b" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  After Photos
                </Link>
              </li>
            </ul>
          </div>

          {/* Evidence */}
          <div>
            <h3 className="text-white font-semibold mb-4">The Evidence</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/exhibit-c" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  Food Evidence (958 photos)
                </Link>
              </li>
              <li>
                <Link to="/exhibit-d" className="text-white/60 hover:text-orange-400 text-sm transition-colors">
                  Toxic Foods (323 photos)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; {currentYear} TheCureTheyHid.com. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Created by <span className="text-orange-400">IronRUST</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
