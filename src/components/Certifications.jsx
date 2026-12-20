import { Award, CheckCircle2, Cloud, Code2, ExternalLink, ShieldCheck, Workflow } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CERT_ICONS = [Cloud, Workflow, Code2, ShieldCheck];

/**
 * 2x2 Archival Credential Plaques with circular seal stamps and perforated verification footers.
 */
export default function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-22 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          title="Verified Technical Credentials"
          subtitle="Credentials spanning cloud foundations, Agile Scrum delivery, data structures, and cybersecurity."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = CERT_ICONS[index] ?? Award;
            const isSageTone = index % 2 === 1;
            const focusTags = cert.focus
              .split(/,|&/)
              .map((part) => part.trim())
              .filter(Boolean);

            return (
              <Reveal key={cert.title} delay={index * 65}>
                <InteractiveSurface className="group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                  <div>
                    {/* Top Serial + Rotating Archival Stamp */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <span className="inline-block rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--text-primary)]">
                          CREDENTIAL {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="font-mono text-xs font-medium text-[var(--accent)]">
                          {cert.issuer}
                        </p>
                      </div>

                      {/* Tactile Circular Seal */}
                      <div
                        className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-dashed transition-transform duration-500 group-hover:rotate-12 ${
                          isSageTone
                            ? 'border-[var(--java-amber)]/55 bg-[var(--java-amber-soft)] text-[var(--java-amber)]'
                            : 'border-[var(--accent)]/55 bg-[var(--accent-soft)] text-[var(--accent)]'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Title & Focus */}
                    <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-[1.35rem]">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cert.focus}
                    </p>

                    {/* Topic Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Perforated Verification Stub */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border-strong)] pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--java-amber)]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified Record
                    </span>

                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </InteractiveSurface>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
