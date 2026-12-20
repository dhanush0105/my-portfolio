import { Globe2, MapPin, Terminal } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  LANGUAGES,
  PERSONAL_INFO,
  SOFT_SKILLS,
} from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Editorial About section pairing narrative depth with languages and soft-skills index.
 */
export default function About() {
  return (
    <section
      id="about"
      className="relative border-b border-[var(--border)] bg-[var(--bg-elevated)] py-22 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Engineering Mindset & Foundation"
          subtitle="Focused on software engineering, backend architecture, and practical full-stack problem solving."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Identity & Languages Column */}
          <Reveal className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-4 border-b border-[var(--border)] pb-6">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                  <span
                    className="absolute -right-1 -bottom-1 h-3 w-3 rounded-full border-2 border-[var(--bg-card)] bg-[var(--java-amber)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--accent)]">
                    {PERSONAL_INFO.primaryRole} - {PERSONAL_INFO.secondaryRole}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--java-amber)]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              {/* Languages Ledger */}
              <div className="mt-7 border-t border-[var(--border)] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  <Globe2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Languages</span>
                </div>

                <div className="mt-4 divide-y divide-[var(--border)]">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between py-2.5">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {lang.name}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-secondary)]">
                        {lang.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Narrative & Soft Skills */}
          <div className="space-y-10 lg:col-span-7">
            <Reveal delay={70}>
              <div className="space-y-5 text-base leading-[1.8] text-[var(--text-secondary)] sm:text-[17px]">
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'text-lg font-medium text-[var(--text-primary)]' : ''}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Clean Typographic Soft Skills Index */}
            <Reveal delay={140}>
              <div className="border-t border-[var(--border)] pt-8">
                <p className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Soft Skills &amp; Working Style
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {SOFT_SKILLS.map((skill, idx) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50"
                    >
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
