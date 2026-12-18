import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import profilePhoto from '../assets/dhanush-profile.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';

const FOCUS_STREAMS = [
  'Core Java & Object-Oriented Design',
  'Spring Boot & RESTful APIs',
  'Data Structures & Problem Solving',
  'Full-Stack Web Applications',
];

const HERO_PILLARS = [
  {
    code: '01',
    label: 'Primary Language',
    value: 'Java · OOP · DSA',
  },
  {
    code: '02',
    label: 'Backend Stack',
    value: 'Spring Boot · Node.js',
  },
  {
    code: '03',
    label: 'Frontend & Data',
    value: 'React.js · MySQL · MongoDB',
  },
  {
    code: '04',
    label: 'Academic Track',
    value: 'M.Tech CSE · SKCET (2023-2028)',
  },
];

/**
 * Refined role header with static titles and subtle focus stream indicator.
 */
function RoleFocusDisplay() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FOCUS_STREAMS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-5 space-y-3">
      <p className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
        <span className="text-[var(--accent)]">{PERSONAL_INFO.primaryRole}</span>
        <span className="mx-3 text-[var(--text-muted)]" aria-hidden="true">
          |
        </span>
        <span>{PERSONAL_INFO.secondaryRole}</span>
      </p>

      <div
        className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] backdrop-blur-xs"
        aria-live="polite"
      >
        <span className="text-[var(--java-amber)]">FOCUS //</span>
        <span
          key={FOCUS_STREAMS[index]}
          className="animate-role-enter font-medium text-[var(--text-primary)]"
        >
          {FOCUS_STREAMS[index]}
        </span>
      </div>
    </div>
  );
}

/**
 * Editorial framed portrait with head-and-shoulders crop, offset border layer, 3D tilt, and hover zoom.
 */
function EditorialPortrait() {
  return (
    <div className="group relative mx-auto w-full max-w-[330px] sm:max-w-[360px]">
      {/* Architectural Offset Frame Accent */}
      <div
        className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border border-[var(--accent)]/40 transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1.5"
        aria-hidden="true"
      />

      <InteractiveSurface className="rounded-2xl p-2.5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
          <img
            src={profilePhoto}
            alt="Dhanush M - Java Developer and Software Developer"
            loading="eager"
            decoding="async"
            className="h-full w-full origin-[52%_34%] scale-[1.24] object-cover object-[52%_28%] saturate-[0.96] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.3]"
          />

          {/* Subtle warm edge vignette */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1B18]/20 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40"
            aria-hidden="true"
          />
        </div>

        {/* Clean Mat Caption Strip below photo */}
        <div className="mt-2.5 flex items-center justify-between px-1.5 py-1">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[10px] font-bold text-[var(--text-primary)]">
              {PERSONAL_INFO.initials}
            </span>
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {PERSONAL_INFO.name}
            </span>
          </div>

          <span className="font-mono text-[11px] font-medium text-[var(--java-amber)]">
            Java Developer
          </span>
        </div>
      </InteractiveSurface>
    </div>
  );
}

/**
 * Hero section pairing editorial typography, interactive portrait crop, and engineering pillars.
 */
export default function Hero({ onOpenResumePreview }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-[var(--border)]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Top Identity & Location Bar */}
            <div className="mb-7 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 font-semibold text-[var(--text-primary)] backdrop-blur-xs">
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-[var(--java-amber)]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--java-amber)]" />
                </span>
                {PERSONAL_INFO.initials} · M.Tech CSE (SKCET)
              </span>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Primary Display Headline */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.06]">
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span className="font-serif text-[1.08em] font-normal italic text-[var(--text-primary)]">
                  {PERSONAL_INFO.name}
                </span>
                <span
                  className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, var(--accent), var(--java-amber))',
                  }}
                  aria-hidden="true"
                />
              </span>
              .
            </h1>

            {/* Developer Role & Animated Focus */}
            <RoleFocusDisplay />

            {/* Value Statement */}
            <blockquote className="mt-7 max-w-xl border-l-2 border-[var(--accent)]/60 pl-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              &ldquo;{PERSONAL_INFO.heroTagline}&rdquo;
            </blockquote>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="btn-shimmer group inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                View Projects
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Download className="h-4 w-4 text-[var(--java-amber)]" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {/* External Profiles & Quick Resume Modal Trigger */}
            <div className="mt-7 flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              {onOpenResumePreview && (
                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--java-amber)] underline-offset-4 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview Resume
                </button>
              )}
            </div>
          </div>

          {/* Right Framed Portrait */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <EditorialPortrait />
          </div>
        </div>

        {/* Bottom Verified Engineering Anchors Strip */}
        <div className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((item) => (
            <InteractiveSurface
              key={item.code}
              className="rounded-xl px-4 py-3.5"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                <span>{item.label}</span>
                <span className="text-[var(--accent)]">{item.code}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">{item.value}</p>
            </InteractiveSurface>
          ))}
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pb-6 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--accent)]"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Java · Spring Boot · React.js
        </span>
      </div>
    </section>
  );
}
