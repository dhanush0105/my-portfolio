import { useState } from 'react';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  Layers,
  Monitor,
  Server,
  Wrench,
} from 'lucide-react';
import { JAVA_SPOTLIGHT, SKILL_CATEGORIES } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  programming: Code2,
  backend: Server,
  concepts: Braces,
  frontend: Layers,
  database: Database,
  tools: Wrench,
  os: Monitor,
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'java-backend', label: 'Java & Backend' },
  { id: 'concepts', label: 'Core Concepts' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'data-tools', label: 'Database & Tools' },
];

/**
 * Bento-style Technical Skills section placing Java at the center with interactive layer sync.
 */
export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredPillar, setHoveredPillar] = useState(null);

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);

  return (
    <section id="skills" className="border-b border-[var(--border)] py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="Technical Stack"
            title="Java-First Engineering Toolkit"
            subtitle="Built on Core Java, OOP, and Data Structures, paired with Spring Boot, React.js, and SQL/NoSQL databases."
          />

          <Reveal delay={60}>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-1 backdrop-blur-xs"
              role="group"
              aria-label="Filter technical skills"
            >
              {FILTER_OPTIONS.map((filter) => {
                const selected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    aria-pressed={selected}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                      selected
                        ? 'bg-[var(--accent)] text-white shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Flagship Java Architecture Bento Hero Tile */}
        <Reveal className="mt-12">
          <InteractiveSurface className="rounded-2xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--java-amber-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--java-amber)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  FLAGSHIP LANGUAGE · PRIMARY EXPERTISE
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                    Java
                  </h3>
                  <span className="font-mono text-sm text-[var(--accent)]">
                    {JAVA_SPOTLIGHT.title}
                  </span>
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {JAVA_SPOTLIGHT.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {JAVA_SPOTLIGHT.pillars.map((pillar, pIdx) => {
                    const isFocused = hoveredPillar === pIdx;
                    return (
                      <div
                        key={pillar.label}
                        onMouseEnter={() => setHoveredPillar(pIdx)}
                        onMouseLeave={() => setHoveredPillar(null)}
                        className={`cursor-default rounded-xl border p-3.5 transition-all duration-200 ${
                          isFocused
                            ? ' -translate-y-0.5 border-[var(--accent)] bg-[var(--bg-card-hover)] shadow-xs'
                            : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {pillar.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {pillar.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Java Stack Diagram synced with pillars */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>JAVA STACK ARCHITECTURE</span>
                    <span className="text-[var(--java-amber)]">OOP · DSA · REST</span>
                  </div>

                  <div className="space-y-2.5">
                    <div
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 transition-all duration-200 ${
                        hoveredPillar === 2
                          ? 'scale-[1.01] border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border)] bg-[var(--bg-card)]'
                      }`}
                    >
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        Spring Boot REST Layer
                      </span>
                      <span className="font-mono text-[11px] text-[var(--accent)]">
                        Controllers &amp; APIs
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-3 transition-all duration-200 ${
                        hoveredPillar === 0 || hoveredPillar === 1
                          ? 'scale-[1.01] shadow-xs'
                          : ''
                      }`}
                      style={{
                        borderColor: 'var(--java-amber)',
                        backgroundColor: 'var(--java-amber-soft)',
                      }}
                    >
                      <div>
                        <span className="block text-sm font-bold text-[var(--text-primary)]">
                          Core Java &amp; OOP
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                          Data Structures · Problem Solving
                        </span>
                      </div>
                      <span className="rounded bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--java-amber)]">
                        CORE
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2">
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          MySQL &amp; MongoDB
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          Data Persistence
                        </p>
                      </div>
                      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2">
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          Git · SDLC
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          Workflow
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveSurface>
        </Reveal>

        {/* Bento Skill Tiles */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <Reveal key={category.id} delay={idx * 45}>
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
                          {category.title}
                        </h3>
                      </div>

                      {category.featured && (
                        <span className="font-mono text-[10px] font-semibold text-[var(--java-amber)]">
                          PRIMARY
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.items.map((skill) => {
                        const isJava = skill.name === 'Java';
                        return (
                          <span
                            key={skill.name}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 ${
                              isJava
                                ? 'border border-[var(--java-amber)] bg-[var(--java-amber-soft)] font-bold text-[var(--java-amber)]'
                                : skill.primary
                                  ? 'border border-[var(--accent)]/40 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                                  : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                            }`}
                          >
                            {skill.name}
                          </span>
                        );
                      })}
                    </div>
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
