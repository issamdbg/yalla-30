import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { auth } from '../../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/matches', label: t('nav.matches') },
    { path: '/tourism', label: t('nav.tourism') },
    { path: '/store', label: t('nav.store') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className="fixed w-full z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(8, 10, 15, 0.95)'
          : 'rgba(8, 10, 15, 0.7)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      }}
    >

      <div
        className="absolute bottom-0 left-0 right-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(193,39,45,0.5) 30%, rgba(193,39,45,0.5) 70%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-[68px]">

          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <img
                src="/logo.png"
                alt="Yalla 30 Logo"
                className="w-9 h-9 object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute -inset-0.5 rounded-xl bg-morocco-red/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span
              className="font-display font-bold text-xl text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              YALLA{' '}
              <span className="gold-text-gradient">30</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={(e) => handleLinkClick(e, path)}
                className="relative text-sm font-medium transition-all duration-200 group"
                style={{
                  color: isActive(path)
                    ? 'rgba(255,255,255,0.95)'
                    : 'rgba(255,255,255,0.5)',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {label}
                {isActive(path) && (
                  <span
                    className="absolute -bottom-[22px] left-0 right-0 h-[2px] rounded-full"
                    style={{ background: '#C1272D' }}
                  />
                )}
                <span
                  className="absolute -bottom-[22px] left-0 right-0 h-[1px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'rgba(255,255,255,0.15)' }}
                />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitcher />
            {user ? (
              <div className="flex items-center gap-4">
                <div
                  className="h-8 w-px"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                />
                <div className="flex flex-col items-end">
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    Welcome
                  </span>
                  <span
                    className="text-sm font-semibold text-white truncate max-w-[120px]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {user.displayName || user.email?.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all duration-200"
                  style={{
                    color: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.04)',
                  }}
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-semibold transition-colors duration-200"
                  style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  Log In
                </Link>
                <Link to="/signup" className="btn-primary" style={{ padding: '9px 22px', fontSize: '13px' }}>
                  Get Started
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center md:hidden gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl transition-all"
              style={{
                color: 'rgba(255,255,255,0.7)',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="md:hidden"
          style={{
            background: 'rgba(8, 10, 15, 0.98)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            backdropFilter: 'blur(24px)',
          }}
        >
          <div className="px-5 py-6 space-y-1">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={(e) => {
                  handleLinkClick(e, path);
                  setIsMobileMenuOpen(false);
                }}
                className="block px-4 py-3 rounded-xl text-[15px] font-semibold transition-all duration-200"
                style={{
                  color: isActive(path) ? '#fff' : 'rgba(255,255,255,0.5)',
                  background: isActive(path) ? 'rgba(193,39,45,0.12)' : 'transparent',
                  borderLeft: isActive(path) ? '2px solid #C1272D' : '2px solid transparent',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {label}
              </Link>
            ))}
            <div
              className="pt-4 mt-4 flex flex-col gap-2"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              {user ? (
                <>
                  <p
                    className="px-4 py-2 text-xs font-bold uppercase tracking-widest"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    Signed in as{' '}
                    <span style={{ color: '#C1272D' }}>
                      {user.displayName || user.email}
                    </span>
                  </p>
                  <button
                    onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    className="w-full text-center px-4 py-3.5 text-sm font-bold text-white rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-3.5 text-sm font-semibold rounded-xl"
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-primary"
                    style={{ textAlign: 'center', justifyContent: 'center' }}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
