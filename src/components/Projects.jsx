import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Database, Github, Layers, Server } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const FEATURE_LAYER_MAP = {
  livestocare: {
    'Treatment tracking': ['client', 'database'],
    'AMU monitoring': ['backend', 'database'],
    'MRL compliance': ['backend', 'database'],
    'Withdrawal-period tracking': ['backend', 'database'],
    'Role-based access': ['client', 'backend'],
    'Compliance alerts': ['client', 'backend'],
    'Analytics dashboards': ['client'],
  },
  'ticket-management': {
    'Ticket management': ['client', 'database'],
    'Real-time status updates': ['client', 'backend'],
    'Priority handling': ['backend', 'database'],
    'Role-based access': ['backend', 'database'],
    'RESTful APIs': ['backend'],
  },
};

const LAYER_BADGES = {
  client: 'UI',
  backend: 'API',
  database: 'DATA',
};

/**
 * Full-width Architectural Case-Study Plate linking a clickable 3-stage pipeline with capabilities.
 */
function ProjectCasePlate({ project, index }) {
  const [activeLayer, setActiveLayer] = useState('all');
  const layerMap = FEATURE_LAYER_MAP[project.id] ?? {};

  const pipelineNodes = [
    { key: 'client', label: 'Client', value: project.architecture.client, icon: Layers, tone: 'terracotta' },
    { key: 'backend', label: 'Backend', value: project.architecture.server, icon: Server, tone: 'sage' },
    { key: 'database', label: 'Database', value: project.architecture.database, icon: Database, tone: 'terracotta' },
  ];

  return (
    <Reveal delay={index * 90}>
      <InteractiveSurface as="article" className="overflow-hidden rounded-3xl">
        {/* Top Masthead Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-3xl leading-none italic text-[var(--accent)]">
              0{index + 1}
            </span>
            <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
              {project.year}
            </span>
            <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
              {project.category}
            </span>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Source</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Main 12-Column Editorial Split */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Narrative, Stack & Interactive 3-Node Architecture Pipeline */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Interactive Connected 3-Node System Flow */}
            <div className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  System Flow - Click Tier to Filter
                </span>
                {activeLayer !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setActiveLayer('all')}
                    className="font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline"
                  >
                    Reset ({project.features.length})
                  </button>
                )}
              </div>

              <div className="mt-3.5 grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch">
                {pipelineNodes.map((node, nodeIdx) => {
                  const NodeIcon = node.icon;
                  const isSelected = activeLayer === node.key;
                  const isDimmed = activeLayer !== 'all' && !isSelected;

                  return (
                    <div key={node.key} className="contents">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveLayer((prev) => (prev === node.key ? 'all' : node.key))
                        }
                        aria-pressed={isSelected}
                        className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                          isSelected
                            ? 'border-[#1f1b18] bg-[#1f1b18] text-[#f5efe6] shadow-sm'
                            : isDimmed
                              ? 'border-[var(--border)] bg-[var(--bg-card)]/60 opacity-55 hover:opacity-95'
                              : 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${
                              isSelected ? 'text-[#f2c68d]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {node.label}
                          </span>
                          <NodeIcon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isSelected
                                ? 'text-[#e8835c]'
                                : node.tone === 'sage'
                                  ? 'text-[var(--java-amber)]'
                                  : 'text-[var(--accent)]'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-2 font-display text-xs font-bold leading-snug">
                          {node.value}
                        </span>
                      </button>

                      {nodeIdx < pipelineNodes.length - 1 && (
                        <div
                          className="flex items-center justify-center py-0.5 sm:px-0.5 sm:py-0"
                          aria-hidden="true"
                        >
                          <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[var(--text-muted)] sm:rotate-0" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="mt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                Pipeline: <span className="font-semibold text-[var(--text-primary)]">{project.architecture.flowLabel}</span>
              </p>
            </div>
          </div>

          {/* Right: Numbered Capabilities Ledger */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Implemented Capabilities
              </span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {activeLayer === 'all'
                  ? `${project.features.length} Modules`
                  : `${LAYER_BADGES[activeLayer]} Layer`}
              </span>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature, fIdx) => {
                const featureLayers = layerMap[feature] ?? [];
                const isMatch = activeLayer === 'all' || featureLayers.includes(activeLayer);
                const layerTag = featureLayers.map((l) => LAYER_BADGES[l]).join(' / ');

                return (
                  <li
                    key={feature}
                    className={`flex items-start justify-between gap-2.5 rounded-xl border px-3.5 py-3 transition-all duration-200 ${
                      isMatch
                        ? activeLayer !== 'all'
                          ? 'border-[var(--accent)] bg-[var(--bg-card)] shadow-xs ring-1 ring-[var(--accent)]/25'
                          : 'border-[var(--border)] bg-[var(--bg-card)]'
                        : 'border-[var(--border)] bg-[var(--bg-card)]/45 opacity-40'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isMatch && activeLayer !== 'all'
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--java-amber)]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="block text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                          {feature}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] text-[var(--text-muted)]">
                          {String(fIdx + 1).padStart(2, '0')} - {layerTag}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </InteractiveSurface>
    </Reveal>
  );
}

/**
 * Projects showcase presenting full-width architectural case-study plates.
 */
export default function Projects() {
  return (
    <section id="projects" className="border-b border-[var(--border)] py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Selected Work"
          title="Practical Software Systems"
          subtitle="Full-stack applications built with structured data modeling, role-based access, and responsive user interfaces."
        />

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectCasePlate key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
