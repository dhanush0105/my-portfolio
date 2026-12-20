import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONTACT_SECTION, PERSONAL_INFO } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Clean editorial Contact section with direct channels and quick action tiles.
 */
export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Get In Touch"
          title={CONTACT_SECTION.heading}
          subtitle={CONTACT_SECTION.description}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <InteractiveSurface className="h-full rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                  Direct Contact
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--java-amber)]/35 bg-[var(--java-amber-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--java-amber)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--java-amber)]" />
                  Available
                </span>
              </div>

              {/* Email Copy Card */}
              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-strong)]">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                      EMAIL
                    </span>
                    <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--java-amber)]" aria-hidden="true" />
                      <span className="text-[var(--java-amber)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Row */}
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--java-amber-soft)] text-[var(--java-amber)]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                    LOCATION
                  </span>
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    {PERSONAL_INFO.location}
                  </span>
                </span>
              </div>

              {/* Direct Email Action */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-card-hover)]"
              >
                <span className="font-mono text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                  Send a direct message via email
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </InteractiveSurface>
          </Reveal>

          {/* Right: Opportunities & Quick Connect Tiles */}
          <Reveal delay={80} className="lg:col-span-7">
            <InteractiveSurface className="h-full rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Briefcase className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Open For Opportunities
                    </p>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      Software Developer - Backend - Full-Stack
                    </h3>
                  </div>
                </div>

                <span className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  Remote &amp; On-site
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Currently pursuing M.Tech CSE (Integrated) at SKCET and actively looking for
                software engineering internships, backend or full-stack roles, and collaborative builds.
              </p>

              {/* Clean Interactive Action Tiles */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-card-hover)]"
                >
                  <div className="flex items-center justify-between">
                    <Linkedin className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[var(--text-primary)]">LinkedIn</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      Connect &amp; message
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--java-amber)] hover:bg-[var(--bg-card-hover)]"
                >
                  <div className="flex items-center justify-between">
                    <Github className="h-5 w-5 text-[var(--java-amber)]" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--java-amber)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[var(--text-primary)]">GitHub</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      View repositories
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  className="btn-shimmer group flex flex-col justify-between rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between">
                    <Download className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[var(--text-primary)]">Resume PDF</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--accent)]">
                      Direct download
                    </p>
                  </div>
                </a>
              </div>
            </InteractiveSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
