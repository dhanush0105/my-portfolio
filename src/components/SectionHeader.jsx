import Reveal from './Reveal';

/**
 * Editorial numbered section heading with monospace index and strong display typography.
 */
export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <Reveal className="max-w-3xl">
      <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
        <span>{index}</span>
        <span className="text-[var(--text-muted)]" aria-hidden="true">-</span>
        <span className="text-[var(--text-secondary)]">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
