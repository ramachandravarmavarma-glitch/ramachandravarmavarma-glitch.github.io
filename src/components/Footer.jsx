import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Code2, ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { navLinks } from './Navbar';

function formatIST(date) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
}

/**
 * Editorial footer featuring the giant outlined display name & live IST clock.
 */
export function Footer({ onNavigate404 }) {
  const year = new Date().getFullYear();
  const [istTime, setIstTime] = useState(() => formatIST(new Date()));

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatIST(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 pb-6">
        <div className="grid gap-10 md:grid-cols-12 items-start">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-emerald/40 bg-gradient-to-br from-emerald-500/20 to-amber-500/25 font-display text-sm font-extrabold text-ink">
                {profile.initials}
              </span>
              <div>
                <p className="font-display font-bold text-ink">{profile.fullName}</p>
                <p className="font-mono text-[11px] text-subtle">
                  {profile.degree} CSE (AI &amp; ML) · {profile.college}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-sm">
              19 public GitHub repositories, 19 live browser mini-labs, and verified source code
              previews built with React, Vite, Tailwind CSS &amp; Framer Motion.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-muted hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle mb-3">
              Connect
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-emerald-400/60 hover:text-emerald-400 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-emerald-400/60 hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email Rama Chandra Varma"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-emerald-400/60 hover:text-emerald-400 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={onNavigate404}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle hover:text-emerald-400 transition-colors"
            >
              <Code2 className="h-3 w-3" />
              Preview custom 404 page
            </button>
          </div>
        </div>

        {/* Monumental hollow outlined wordmark */}
        <div className="mt-10 pt-6 border-t border-line overflow-hidden select-none text-center">
          <p className="text-outline-display font-condensed text-[8.4vw] sm:text-[7.2vw] lg:text-[6.1rem] xl:text-[6.6rem] font-extrabold italic uppercase leading-[0.9] tracking-tight whitespace-nowrap">
            Rama Chandra Varma
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle">
          <p>© {year} {profile.fullName}</p>
          <p className="font-mono uppercase tracking-widest text-[11px] text-emerald-400">
            INDIA · {istTime} IST
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-ink transition-colors"
          >
            Back to top <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
