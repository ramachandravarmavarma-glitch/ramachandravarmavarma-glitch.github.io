import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  GraduationCap,
  FolderGit2,
  Award,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { TypingText } from '../components/TypingText';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MagneticWrap } from '../components/MagneticWrap';
import { TiltCard } from '../components/TiltCard';
import { DraftFrame } from '../components/DraftFrame';

/**
 * Hero section with asymmetric editorial layout, scroll-linked parallax portrait,
 * magnetic CTAs, animated counters, and typing role text.
 */
export function Hero({ onDownloadResumeClick }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const localProjectCount = projects.filter((p) => p.sourceStatus === 'desktop').length;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Giant editorial background wordmark (echoing viral portfolio Hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 sm:top-20 flex justify-center overflow-hidden select-none"
      >
        <span className="font-condensed text-[21vw] sm:text-[18vw] lg:text-[15.5rem] font-extrabold italic uppercase leading-none tracking-tight text-gradient opacity-[0.14]">
          PORTFOLIO
        </span>
      </div>

      {/* 3D Perspective receding floor grid at Hero base */}
      <div
        aria-hidden="true"
        className="hero-floor-grid pointer-events-none absolute -bottom-16 left-[-20%] right-[-20%] h-72 opacity-55 [mask-image:linear-gradient(to_top,black_30%,transparent_100%)]"
      />

      {/* Subtle architectural grid & ambient parallax glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-mesh-grid [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbParallaxY }}
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-500/18 blur-[110px] animate-pulse-slow"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: cardParallaxY }}
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-amber-500/16 blur-[120px] animate-pulse-slow"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center w-full">
        {/* Left column — headline, roles, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 min-w-0"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-blue/35 bg-surface px-4 py-1.5 font-mono text-xs text-accent-blue backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.availability}</span>
          </span>

          <h1 className="mt-6 font-display text-[2.15rem] sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-ink leading-[1.1] break-words">
            Hi, I&apos;m{' '}
            <span className="text-gradient block sm:inline">
              {profile.fullName}
            </span>
          </h1>

          <p className="mt-4 font-display text-lg sm:text-xl font-medium text-ink/90 leading-snug">
            {profile.tagline}
          </p>

          <div className="mt-4 rounded-xl border border-line bg-surface px-4 py-2.5 inline-flex max-w-full overflow-hidden backdrop-blur-md">
            <TypingText phrases={profile.typingPhrases} />
          </div>

          <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
            {profile.heroIntro}
          </p>

          {/* Primary action buttons with magnetic pull */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrap>
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                View My Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </MagneticWrap>
            <MagneticWrap strength={0.14}>
              <button
                type="button"
                onClick={onDownloadResumeClick}
                className="btn-ghost inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4 text-accent-blue" />
                Download Resume
              </button>
            </MagneticWrap>
            <MagneticWrap strength={0.14}>
              <a
                href="#demos"
                className="btn-ghost inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <Sparkles className="h-4 w-4 text-accent-purple" />
                Try Live Demos
              </a>
            </MagneticWrap>
          </div>

          {/* Social icon row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-subtle">
              Find me on
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title={`GitHub (@${profile.contact.githubHandle})`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-accent-blue/60 hover:text-accent-blue hover:-translate-y-0.5 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile placeholder"
                title={profile.contact.linkedinIsPlaceholder ? 'Replace with your LinkedIn URL in src/data/profile.js' : 'LinkedIn'}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-accent-blue/60 hover:text-accent-blue hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email placeholder"
                title={profile.contact.emailIsPlaceholder ? 'Replace with your email in src/data/profile.js' : profile.contact.email}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-accent-blue/60 hover:text-accent-blue hover:-translate-y-0.5 transition-all"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              <MapPin className="h-3.5 w-3.5 text-accent-purple" />
              {profile.location}
            </span>
          </div>
        </motion.div>

        {/* Right column — Futuristic portrait frame with scroll parallax & 3D tilt */}
        <motion.div
          style={{ y: cardParallaxY }}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 min-w-0"
        >
          <div className="relative mx-auto max-w-md">
            {/* Soft rotating aurora aura ring */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
              className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-tr from-emerald-500/35 via-transparent to-amber-500/32 blur-2xl opacity-75"
            />

            <DraftFrame label="Portrait" size="Rama · 2028">
              <TiltCard maxTilt={5} className="rounded-[2rem]">
                <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-[#070d1f] aspect-square">
                <img
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811] via-[#050811]/75 to-transparent px-4 pb-4 pt-12">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {profile.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-sky-300">
                        {profile.college} · {profile.graduationYear}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-1 font-mono text-[10px] text-sky-200 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      AI &amp; ML
                    </span>
                  </div>
                </div>
              </div>

              {profile.photo.isPlaceholder ? (
                <p className="mt-3 text-center font-mono text-[10.5px] text-subtle">
                  Swap placeholder with your photo at{' '}
                  <code className="text-accent-blue">{profile.photo.replaceGuide}</code>
                </p>
              ) : null}

              {/* Verified profile stats with animated counters */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-line bg-surface-elevated p-3 text-center">
                  <GraduationCap className="mx-auto h-4 w-4 text-accent-blue mb-1" />
                  <p className="font-display text-lg font-bold text-ink">
                    <AnimatedCounter value={Number(profile.cgpa)} decimals={1} durationMs={900} />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">CGPA</p>
                </div>
                <div className="rounded-xl border border-line bg-surface-elevated p-3 text-center">
                  <FolderGit2 className="mx-auto h-4 w-4 text-accent-purple mb-1" />
                  <p className="font-display text-lg font-bold text-ink">
                    <AnimatedCounter value={localProjectCount} durationMs={950} />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">GitHub Apps</p>
                </div>
                <div className="rounded-xl border border-line bg-surface-elevated p-3 text-center">
                  <Award className="mx-auto h-4 w-4 text-accent-cyan mb-1" />
                  <p className="font-display text-lg font-bold text-ink">
                    <AnimatedCounter value={Number(profile.graduationYear)} durationMs={1100} />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">Class Of</p>
                </div>
              </div>
                </div>
              </TiltCard>
            </DraftFrame>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
