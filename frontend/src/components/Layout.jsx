/**
 * ============================================================
 * Layout — App shell with navigation
 *
 * 🧠 SUPER POWERS — Z-Gen Navigation Design:
 *
 * - Sticky header with glass morphism (consistent depth cue)
 * - Brand uses gradient text (emotion colors) — the brand IS emotion
 * - Minimal nav: just brand + "合集" link — reduces cognitive load
 * - The header blurs content behind it (backdrop-blur) — modern depth
 * ============================================================
 */
import { Link, useLocation } from 'react-router-dom';
import { Compass, Sparkles } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#FFFBF5]/80 backdrop-blur-xl border-b border-gray-100/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emotion-awe via-emotion-euphoria to-emotion-wonder
                            flex items-center justify-center shadow-md group-hover:shadow-lg
                            transition-all duration-300 group-hover:scale-105">
              <Compass size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg gradient-text
                             bg-gradient-to-r from-emotion-awe to-emotion-euphoria">
              100种不可思议旅行
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-3">
            {!isHome && (
              <Link
                to="/"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                           text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-all"
              >
                <Sparkles size={14} />
                发现
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100/50 py-8 text-center">
        <p className="text-sm text-gray-300">
          100种不可思议旅行 · 用情绪重新发现世界
        </p>
      </footer>
    </div>
  );
}
