import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

interface NavbarProps {
  t: any;
  lang: 'en' | 'ta';
  toggleLang: () => void;
  variant?: 'home' | 'inner';
}

export default function Navbar({ t, lang, toggleLang, variant = 'inner' }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { label: t.home, path: '/' },
    { label: t.about, path: '/about' },
    { label: t.programs, path: '/programs' },
    { label: t.donate, path: '/donate' },
    { label: t.contact, path: '/contact' },
  ];

  const isTransparent = variant === 'home' && isHomePage && !scrolled;
  const navBg = isTransparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur shadow-sm';
  const textColor = isTransparent ? 'text-white' : 'text-gray-900';
  const linkColor = isTransparent ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-primary';
  const langBorder = isTransparent ? 'border-white/40 text-white' : 'border-gray-300 text-gray-700';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className={`font-semibold text-base lg:text-lg transition-colors ${textColor}`}>
              My Mother Trust
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === l.path ? 'text-primary font-semibold' : linkColor
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/donate"
              className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-dark transition-colors shadow-sm"
            >
              {t.donateNow}
            </Link>
            <button
              onClick={toggleLang}
              className={`text-sm font-semibold px-3 py-1.5 rounded border transition-colors hover:opacity-80 ${langBorder}`}
            >
              {lang === 'en' ? 'EN | த' : 'த | EN'}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={toggleLang}
              className={`text-sm font-semibold px-2 py-1 rounded border ${langBorder}`}
            >
              {lang === 'en' ? 'EN' : 'த'}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className={`p-2 rounded-lg ${isTransparent ? 'text-white' : 'text-gray-700'}`}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t shadow-lg animate-in slide-in-from-top-2">
          <div className="px-4 py-3 space-y-1">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-lg font-medium transition-colors ${
                  location.pathname === l.path
                    ? 'bg-light text-primary'
                    : 'text-gray-700 hover:bg-light hover:text-primary'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="block bg-primary text-white text-center px-5 py-2.5 rounded-lg font-medium mt-2 hover:bg-dark transition-colors"
            >
              {t.donateNow}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
