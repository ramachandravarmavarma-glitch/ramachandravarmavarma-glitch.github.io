import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { profile } from '../data/profile';
import { navLinks } from './Navbar';

/**
 * Clean portfolio footer with verified links and quick navigation.
 */
export function Footer({ onNavigate404 }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-surface backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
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
              Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons. All project
              data lives in editable files under <code className="font-mono text-xs text-ink">src/data/</code>.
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
                    className="text-muted hover:text-accent-blue transition-colors"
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
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-accent-blue/60 hover:text-accent-blue transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (editable placeholder)"
                title={profile.contact.linkedinIsPlaceholder ? 'Replace with your LinkedIn URL in src/data/profile.js' : 'LinkedIn'}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-accent-blue/60 hover:text-accent-blue transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email (editable placeholder)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted hover:border-accent-blue/60 hover:text-accent-blue transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={onNavigate404}
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle hover:text-accent-blue transition-colors"
            >
              <Code2 className="h-3 w-3" />
              Preview custom 404 page
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle">
          <p>© {year} {profile.fullName}. All rights reserved.</p>
          <p className="font-mono">
            {profile.location} · Class of {profile.graduationYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
