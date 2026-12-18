import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Editorial Education ledger presenting SKCET Integrated M.Tech CSE details.
 */
export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-22 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Education"
          title="Academic Background"
          subtitle="Five-year integrated postgraduate program in Computer Science and Engineering."
        />

        <Reveal className="mt-12">
          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-5 font-mono text-2xl font-bold text-[var(--java-amber)]">
                  {EDUCATION.period}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {EDUCATION.degree}
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  {EDUCATION.location}
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <p className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Institution
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  {EDUCATION.institution}
                </h3>

                <ul className="mt-6 space-y-3">
                  {EDUCATION.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
