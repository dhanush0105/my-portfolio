import { Award, Cloud, Code2, ExternalLink, ShieldCheck, Workflow } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CERT_ICONS = [Cloud, Workflow, Code2, ShieldCheck];

/**
 * Hairline architectural ledger displaying verified certifications.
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
          subtitle="Structured credentials across cloud architecture, Agile Scrum, Java data structures, and cybersecurity."
        />

        <div className="mt-12 divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = CERT_ICONS[index] ?? Award;

            return (
              <Reveal key={cert.title} delay={index * 55}>
                <div className="group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[var(--bg-card-hover)] sm:flex-row sm:items-center sm:px-8">
                  <div className="flex items-start gap-4 sm:items-center">
                    <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                      0{index + 1}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{cert.focus}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pl-9 sm:pl-0">
                    <span className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                      {cert.issuer}
                    </span>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
