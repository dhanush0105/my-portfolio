import { useState } from 'react';
import { ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CURRICULUM_STATIONS = [
  {
    id: 'phase-1',
    step: '01',
    years: '2023 - 2024',
    title: 'Programming & CS Base',
    status: 'Completed',
    summary:
      'Built foundations in programming logic, memory concepts, and structured algorithmic problem solving.',
    topics: ['C', 'Java', 'Python', 'Problem Solving', 'HTML & CSS'],
  },
  {
    id: 'phase-2',
    step: '02',
    years: '2024 - 2025',
    title: 'Data Structures & OOP',
    status: 'Completed',
    summary:
      'Focused on object-oriented software design, linear & tree data structures, and relational schemas.',
    topics: ['OOP', 'Data Structures', 'Spring Boot', 'MySQL', 'REST APIs'],
  },
  {
    id: 'phase-3',
    step: '03',
    years: '2025 - 2026',
    title: 'Full-Stack & Engineering',
    status: 'Current Phase',
    summary:
      'Applying SDLC, Agile Scrum practices, and full-stack web architectures across real software builds.',
    topics: ['React.js', 'Node.js', 'MongoDB', 'SDLC', 'Git & GitHub'],
  },
  {
    id: 'phase-4',
    step: '04',
    years: '2026 - 2028',
    title: 'Integrated M.Tech Track',
    status: 'Upcoming',
    summary:
      'Advancing postgraduate computer science engineering, distributed systems, and capstone architecture.',
    topics: ['System Design', 'Cloud Foundations', 'Security Analysis', 'Scalable Systems'],
  },
];

const YEAR_MARKERS = ['Y1', 'Y2', 'Y3', 'Y4', 'Y5'];

/**
 * Open editorial Education monograph paired with an interactive vertical curriculum spine.
 */
export default function Education() {
  const [activeStationId, setActiveStationId] = useState('phase-3');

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

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Open Editorial Monograph (Zero Outer Card Box) */}
          <Reveal className="lg:col-span-5">
            <div>
              {/* Oversized 2023 - 2028 Typographic Span */}
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  2023
                </span>
                <span className="h-[2px] flex-1 bg-[var(--border-strong)]" aria-hidden="true" />
                <span className="font-serif text-4xl italic text-[var(--accent)] sm:text-5xl">
                  2028
                </span>
              </div>

              {/* 5-Year Integrated Progress Segments */}
              <div className="mt-4 flex items-center gap-1.5" aria-label="Five-year program progression">
                {YEAR_MARKERS.map((marker, idx) => {
                  const completedOrCurrent = idx <= 3;
                  const isCurrent = idx === 3;
                  return (
                    <div key={marker} className="flex-1">
                      <div
                        className={`h-1.5 rounded-full ${
                          isCurrent
                            ? 'bg-[var(--accent)]'
                            : completedOrCurrent
                              ? 'bg-[#1f1b18]'
                              : 'bg-[var(--border-strong)]/60'
                        }`}
                      />
                      <span
                        className={`mt-1 block font-mono text-[10px] ${
                          isCurrent
                            ? 'font-bold text-[var(--accent)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {marker}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Institution & Degree Hairline Ledger */}
              <div className="mt-7 border-y border-[var(--border-strong)] py-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1f1b18] text-[#f5efe6]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                      {EDUCATION.institution}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium text-[var(--accent)]">
                      {EDUCATION.degree}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--java-amber)]" aria-hidden="true" />
                      {EDUCATION.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hairline Highlights */}
              <div className="mt-6">
                <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Program Highlights
                </p>
                <ul className="mt-3 divide-y divide-[var(--border)]">
                  {EDUCATION.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-[var(--accent)]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Vertical Curriculum Spine */}
          <Reveal delay={90} className="lg:col-span-7">
            <div className="relative pl-10 sm:pl-12">
              {/* Continuous Vertical Spine Line */}
              <div
                className="pointer-events-none absolute top-5 bottom-5 left-[15px] w-[2px] bg-[var(--border-strong)] sm:left-[19px]"
                aria-hidden="true"
              />

              <div className="space-y-4">
                {CURRICULUM_STATIONS.map((station) => {
                  const isActive = station.id === activeStationId;

                  return (
                    <div key={station.id} className="relative">
                      {/* Circular Milestone Station Node */}
                      <span
                        className={`absolute top-4 -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold transition-all duration-200 sm:-left-12 sm:h-10 sm:w-10 sm:text-xs ${
                          isActive
                            ? 'scale-105 border-[var(--accent)] bg-[#1f1b18] text-[#f5efe6] shadow-sm'
                            : 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                        }`}
                        aria-hidden="true"
                      >
                        {station.step}
                      </span>

                      <div
                        className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                          isActive
                            ? 'border-[#1f1b18] bg-[var(--bg-card)] shadow-md'
                            : 'border-[var(--border)] bg-[var(--bg-card)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveStationId(station.id)}
                          aria-expanded={isActive}
                          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono text-[11px] font-bold ${
                                  isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                                }`}
                              >
                                {station.years}
                              </span>
                              <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                                {station.status}
                              </span>
                            </div>
                            <h4 className="mt-1 font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                              {station.title}
                            </h4>
                          </div>

                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                              isActive ? 'rotate-180 text-[var(--accent)]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isActive && (
                          <div className="animate-skill-in border-t border-[var(--border)] bg-[var(--bg-elevated)]/65 px-5 py-4">
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                              {station.summary}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {station.topics.map((topic) => (
                                <span
                                  key={topic}
                                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
