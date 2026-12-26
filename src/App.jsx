import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, navLinks } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { ProjectModal } from './components/ProjectModal';
import { NotFoundPage } from './components/NotFoundPage';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Achievements } from './sections/Achievements';
import { Resume } from './sections/Resume';
import { Contact } from './sections/Contact';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

function isUnknownRoute() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;
  if (hash === '#/404' || hash === '#404') return true;
  if (path !== '/' && path !== '/index.html') return true;
  return false;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const activeId = useScrollSpy(sectionIds);

  const [loading, setLoading] = useState(!reducedMotion);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showNotFound, setShowNotFound] = useState(isUnknownRoute);
  const [resumeTrigger, setResumeTrigger] = useState(0);

  // Fast initial loader (skipped immediately for reduced motion users).
  useEffect(() => {
    if (reducedMotion) {
      setLoading(false);
      return undefined;
    }
    const timer = setTimeout(() => setLoading(false), 720);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  // Listen to browser navigation changes for custom 404 support.
  useEffect(() => {
    const syncRoute = () => setShowNotFound(isUnknownRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleGoHome = (targetId = 'home') => {
    setShowNotFound(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.location.hash = targetId === 'home' ? '' : `#${targetId}`;
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  };

  const handleOpen404 = () => {
    window.location.hash = '#/404';
    setShowNotFound(true);
    window.scrollTo({ top: 0 });
  };

  const handleHeroResumeClick = () => {
    setResumeTrigger((prev) => prev + 1);
    const el = document.getElementById('resume');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Keyboard skip link for screen readers & power users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <LoadingScreen isVisible={loading} />
      <CustomCursor />
      <ScrollProgress />

      <Navbar
        activeId={showNotFound ? '' : activeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateHome={handleGoHome}
      />

      {showNotFound ? (
        <NotFoundPage onGoHome={() => handleGoHome('home')} />
      ) : (
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero onDownloadResumeClick={handleHeroResumeClick} />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Education />
          <Achievements />
          <Resume triggerFeedback={resumeTrigger} />
          <Contact />
        </main>
      )}

      <Footer onNavigate404={handleOpen404} />
      <BackToTop />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}
