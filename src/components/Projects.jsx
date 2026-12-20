import { useState } from 'react';
import { ArrowUpRight, Database, Github, Layers, Server } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

/**
 * Full-width editorial project row with interactive Features / Architecture switcher.
 */
function ProjectShowcaseRow({ project, index }) {
  const [panelTab, setPanelTab] = useState('features');
  const featuresTabId = `${project.id}-tab-features`;
  const archTabId = `${project.id}-tab-architecture`;
  const panelId = `${project.id}-panel`;

  return (
    <Reveal delay={index * 90}>
      <InteractiveSurface as="article" className="rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Stack Column */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold text-[var(--java-amber)]">
                {project.year}
              </span>
              <span className="text-[var(--accent)]">{project.category}</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.7rem]">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.description}
            </p>

            {/* Verified Technologies */}
            <div className="mt-6">
              <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                Verified Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Profile</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Interactive Capability & Architecture Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Technical Breakdown
                </span>

                <div
                  className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-0.5"
                  role="tablist"
                  aria-label={`${project.title} details`}
                >
                  <button
                    id={featuresTabId}
                    type="button"
                    role="tab"
                    aria-selected={panelTab === 'features'}
                    aria-controls={panelId}
                    onClick={() => setPanelTab('features')}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      panelTab === 'features'
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Features
                  </button>
                  <button
                    id={archTabId}
                    type="button"
                    role="tab"
                    aria-selected={panelTab === 'architecture'}
                    aria-controls={panelId}
                    onClick={() => setPanelTab('architecture')}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      panelTab === 'architecture'
                        ? 'bg-[var(--accent)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    Architecture
                  </button>
                </div>
              </div>

              <div
                id={panelId}
                role="tabpanel"
                aria-labelledby={panelTab === 'features' ? featuresTabId : archTabId}
              >
                {panelTab === 'features' ? (
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature, fIdx) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <span className="font-mono text-[11px] text-[var(--java-amber)]">
                          {String(fIdx + 1).padStart(2, '0')}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-3">
                      <div className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[var(--text-muted)]">Client</span>
                      </div>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {project.architecture.client}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-3">
                      <div className="flex items-center gap-2.5">
                        <Server className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[var(--accent)]">Backend</span>
                      </div>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {project.architecture.server}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-3">
                      <div className="flex items-center gap-2.5">
                        <Database className="h-4 w-4 text-[var(--java-amber)]" aria-hidden="true" />
                        <span className="font-mono text-xs text-[var(--text-muted)]">Data</span>
                      </div>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {project.architecture.database}
                      </span>
                    </div>

                    <p className="pt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      Flow: {project.architecture.flowLabel}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </InteractiveSurface>
    </Reveal>
  );
}

/**
 * Projects showcase section presenting verified full-stack applications.
 */
export default function Projects() {
  return (
    <section id="projects" className="border-b border-[var(--border)] py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Selected Work"
          title="Practical Software Systems"
          subtitle="Applications engineered with clear data modeling, role-based access, and responsive user interfaces."
        />

        <div className="mt-12 space-y-6">
          {PROJECTS.map((project, index) => (
            <ProjectShowcaseRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
