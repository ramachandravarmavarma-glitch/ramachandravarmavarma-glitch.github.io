import { Reveal } from './Reveal';

/**
 * Consistent editorial section heading with index badge and optional description.
 */
export function SectionHeading({ index, eyebrow, title, highlight, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col gap-3 max-w-3xl mb-12 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-xs tracking-wider uppercase text-accent-blue">
        {index ? <span className="opacity-70">{index}</span> : null}
        {index ? <span className="h-1 w-1 rounded-full bg-accent-purple" /> : null}
        <span>{eyebrow}</span>
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-bold tracking-tight text-ink leading-[1.12]">
        {title}{' '}
        {highlight ? <span className="text-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
