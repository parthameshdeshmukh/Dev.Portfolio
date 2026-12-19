import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  activeSection: string;
  route: 'home' | 'torquetalk';
  onNavigate: (route: 'home' | 'torquetalk', sectionId?: string) => void;
  onLogoTripleClick: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'lab', label: 'Lab' },
  { id: 'about', label: 'About' },
  { id: 'torquetalk', label: 'TorqueTalk', isRoute: true },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenPalette,
  activeSection,
  route,
  onNavigate,
  onLogoTripleClick,
}: NavbarProps) {
  const [time, setTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clicks, setClicks] = useState<{ count: number; last: number }>({ count: 0, last: 0 });

  const handleLogoClick = () => {
    const now = Date.now();
    if (now - clicks.last < 550) {
      const next = clicks.count + 1;
      if (next >= 3) {
        onLogoTripleClick();
        setClicks({ count: 0, last: 0 });
        return;
      }
      setClicks({ count: next, last: now });
    } else {
      setClicks({ count: 1, last: now });
      onNavigate('home', 'home');
    }
  };

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setTime(fmt.format(new Date()));
      } catch {
        setTime(new Date().toTimeString().slice(0, 5));
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (link: (typeof NAV_LINKS)[number]) => {
    setMobileOpen(false);
    if (link.isRoute) onNavigate('torquetalk');
    else onNavigate('home', link.id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
          scrolled || route === 'torquetalk' ? 'border-[var(--line)]' : 'border-transparent'
        }`}
        style={{
          backgroundColor:
            scrolled || route === 'torquetalk' ? 'var(--bg-glass)' : 'transparent',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Wordmark + Mumbai Time */}
          <div className="flex items-center gap-6">
            <button
              onClick={handleLogoClick}
              className="group flex items-center gap-2 font-sans font-bold text-lg tracking-tight"
              aria-label="Back to home (triple-click for Launch Control)"
              title="Triple-click for Launch Control"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full transition-transform duration-200 group-hover:scale-125"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span>PD</span>
              <span className="font-tech text-[10px] opacity-60 align-super">®</span>
            </button>

            <div
              className="hidden lg:flex items-center gap-2 font-tech text-[11px] tracking-[0.14em] uppercase"
              style={{ color: 'var(--ink-dim)' }}
            >
              <span className="opacity-60">{PROFILE.airportCode}</span>
              <span className="tabular-nums">{time || '--:--'}</span>
              <span className="opacity-50">IST</span>
            </div>
          </div>

          {/* Center: Clean nav */}
          {route === 'home' ? (
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-1 rounded-full border px-2 py-1.5"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
            >
              {NAV_LINKS.map((link) => {
                const isActive = !link.isRoute && activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLink(link)}
                    className="px-3.5 py-1.5 text-[12px] font-medium tracking-wide rounded-full transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive
                        ? 'var(--accent-ink)'
                        : link.isRoute
                        ? 'var(--accent)'
                        : 'var(--ink-dim)',
                    }}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          ) : (
            <button
              onClick={() => onNavigate('home', 'home')}
              className="hidden md:inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-tech text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </button>
          )}

          {/* Right: Command + Theme + Mobile menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              className="hidden sm:flex items-center gap-2 rounded-full border px-3 py-1.5 font-tech text-[11px] transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--line)', color: 'var(--ink-dim)' }}
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>

            <button
              onClick={onToggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={theme === 'dark' ? 'Studio Print (Light)' : 'Night Telemetry (Dark)'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] md:hidden flex flex-col justify-between p-6"
            style={{ backgroundColor: 'var(--bg)' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-tech text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                Navigation
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border"
                style={{ borderColor: 'var(--line)' }}
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('home', 'home');
                }}
                className="flex items-baseline gap-4 border-b py-3 text-left"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="font-tech text-xs" style={{ color: 'var(--accent)' }}>01</span>
                <span className="font-sans text-4xl font-semibold tracking-tight">Home</span>
              </button>
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.id}
                  onClick={() => handleLink(link)}
                  className="flex items-baseline gap-4 border-b py-3 text-left"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <span className="font-tech text-xs" style={{ color: 'var(--accent)' }}>
                    0{idx + 2}
                  </span>
                  <span
                    className="font-sans text-4xl font-semibold tracking-tight"
                    style={{ color: link.isRoute ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {link.label}
                  </span>
                </button>
              ))}
            </div>

            <div
              className="flex items-center justify-between font-tech text-[11px] uppercase tracking-[0.16em]"
              style={{ color: 'var(--ink-dim)' }}
            >
              <span>{PROFILE.location}</span>
              <span>{time} IST</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
