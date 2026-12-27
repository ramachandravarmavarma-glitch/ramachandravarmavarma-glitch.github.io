import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MousePointer2, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { profile } from '../data/profile';

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'demos', label: 'Demos' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Sticky glassmorphic navigation bar with scroll-spy highlight and mobile drawer.
 */
export function Navbar({ activeId, theme, onToggleTheme, swarmEnabled, onToggleSwarm, onNavigateHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLinkClick = (e, id) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(id);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-sm' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Monogram / Brand */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="Go to top — Rama Chandra Varma"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-emerald/40 bg-gradient-to-br from-emerald-500/20 to-amber-500/25 font-display text-sm font-extrabold text-ink shadow-glow transition-transform group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-ink">
              {profile.fullName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              AI &amp; ML · {profile.graduationYear}
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 rounded-2xl border border-line bg-surface px-2 py-1.5 backdrop-blur-xl">
          {navLinks.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/20 to-amber-500/20 border border-accent-emerald/40"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {onToggleSwarm ? (
            <button
              type="button"
              onClick={onToggleSwarm}
              aria-pressed={swarmEnabled}
              title={swarmEnabled ? 'Pause roaming AI agent cursors' : 'Enable roaming AI agent cursors'}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 font-mono text-[10.5px] font-medium transition-colors ${
                swarmEnabled
                  ? 'border-emerald-400/45 bg-emerald-500/10 text-emerald-400'
                  : 'border-line bg-surface text-subtle hover:text-ink'
              }`}
            >
              <MousePointer2 className="h-3.5 w-3.5" />
              <span>FX {swarmEnabled ? 'ON' : 'OFF'}</span>
            </button>
          ) : null}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center rounded-xl btn-primary px-4 py-2 text-xs font-semibold"
          >
            Hire / Connect
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-accent-blue/50 transition-colors"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 overflow-hidden rounded-2xl border border-line bg-surface-elevated p-3 shadow-glass backdrop-blur-2xl"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => {
                const active = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-emerald-500/20 to-amber-500/20 text-accent-emerald border border-accent-emerald/40'
                        : 'text-muted hover:bg-surface hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
