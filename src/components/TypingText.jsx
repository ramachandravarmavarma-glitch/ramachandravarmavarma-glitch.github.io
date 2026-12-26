import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Accessible animated typing text cycling through developer focus areas.
 */
export function TypingText({ phrases = [], typingSpeed = 58, deletingSpeed = 30, pauseMs = 1750 }) {
  const reducedMotion = usePrefersReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length || reducedMotion) {
      setDisplayed(phrases[0] || '');
      return undefined;
    }

    const current = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const nextText = isDeleting
        ? current.slice(0, displayed.length - 1)
        : current.slice(0, displayed.length + 1);
      timeout = setTimeout(
        () => setDisplayed(nextText),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs, reducedMotion]);

  return (
    <span className="inline-flex items-center font-mono text-sm sm:text-base text-accent-blue min-h-[1.6rem]">
      <span className="mr-2 text-accent-purple select-none">&gt;_</span>
      <span>{displayed}</span>
      {!reducedMotion ? (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.15em] w-[2px] bg-accent-blue animate-pulse"
        />
      ) : null}
    </span>
  );
}
