import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Braces,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  Layers,
  Monitor,
  Server,
  Wrench,
} from 'lucide-react';
import InteractiveSurface from './InteractiveSurface';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const CATEGORY_META = {
  programming: { label: 'Programming', icon: Code2 },
  backend: { label: 'Backend', icon: Server },
  concepts: { label: 'Core Concepts', icon: Braces },
  frontend: { label: 'Frontend', icon: Layers },
  database: { label: 'Database', icon: Database },
  tools: { label: 'Tools', icon: Wrench },
  os: { label: 'Operating Systems', icon: Monitor },
};

const SKILL_NODES = [
  {
    id: 'java',
    name: 'Java',
    code: 'CORE-01',
    category: 'programming',
    flagship: true,
    summary:
      'Primary programming language for object-oriented design, data structures, algorithmic problem solving, and backend engineering.',
    related: ['spring-boot', 'oop', 'data-structures', 'rest-apis', 'mysql', 'problem-solving'],
    evidence: [
      { type: 'Certification', label: 'Data Structure Using Java', href: '#certifications' },
      { type: 'Academic Focus', label: 'M.Tech CSE Core Foundation (SKCET)', href: '#education' },
    ],
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    code: 'API-01',
    category: 'backend',
    primary: true,
    summary:
      'Java backend framework used to build structured RESTful APIs, priority handling workflows, and role-based access control.',
    related: ['java', 'rest-apis', 'mysql', 'react', 'oop'],
    evidence: [
      {
        type: 'Project (2025)',
        label: 'Customer Support Ticket Management System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'oop',
    name: 'OOP',
    code: 'CON-01',
    category: 'concepts',
    primary: true,
    summary:
      'Designing modular, maintainable Java software using encapsulation, inheritance, abstraction, and polymorphism.',
    related: ['java', 'spring-boot', 'data-structures', 'sdlc'],
    evidence: [
      { type: 'Core Practice', label: 'Primary Java Application Architecture', href: '#about' },
    ],
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    code: 'CON-02',
    category: 'concepts',
    primary: true,
    summary:
      'Structuring data efficiently with arrays, linked structures, stacks, queues, and trees for reliable problem solving.',
    related: ['java', 'problem-solving', 'oop', 'c'],
    evidence: [
      { type: 'Certification', label: 'Data Structure Using Java', href: '#certifications' },
    ],
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    code: 'CON-03',
    category: 'concepts',
    primary: true,
    summary:
      'Designing clean HTTP endpoints, status workflows, and client-server data contracts for full-stack web applications.',
    related: ['spring-boot', 'node-js', 'react', 'java', 'mysql', 'mongodb'],
    evidence: [
      {
        type: 'Project (2025)',
        label: 'Customer Support Ticket Management System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'react',
    name: 'React.js',
    code: 'UI-01',
    category: 'frontend',
    primary: true,
    summary:
      'Component-driven frontend development for responsive dashboards, ticket workspaces, and interactive monitoring interfaces.',
    related: ['javascript', 'html', 'css', 'spring-boot', 'node-js', 'rest-apis'],
    evidence: [
      {
        type: 'Project (2026)',
        label: 'LivestoCare - Livestock Health & MRL System',
        href: '#projects',
      },
      {
        type: 'Project (2025)',
        label: 'Customer Support Ticket Management System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'node-js',
    name: 'Node.js',
    code: 'API-02',
    category: 'backend',
    summary:
      'JavaScript runtime used for server-side request handling, role-based access, and compliance data workflows.',
    related: ['javascript', 'mongodb', 'react', 'rest-apis'],
    evidence: [
      {
        type: 'Project (2026)',
        label: 'LivestoCare - Livestock Health & MRL System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    code: 'DB-01',
    category: 'database',
    summary:
      'Relational database management for structured ticket records, user roles, and priority state persistence.',
    related: ['spring-boot', 'java', 'rest-apis'],
    evidence: [
      {
        type: 'Project (2025)',
        label: 'Customer Support Ticket Management System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    code: 'DB-02',
    category: 'database',
    summary:
      'Document database used to store livestock treatment logs, antimicrobial usage, and MRL compliance records.',
    related: ['node-js', 'react', 'rest-apis'],
    evidence: [
      {
        type: 'Project (2026)',
        label: 'LivestoCare - Livestock Health & MRL System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    code: 'LANG-02',
    category: 'programming',
    summary: 'Readable general-purpose scripting and algorithmic problem solving alongside Java and C.',
    related: ['java', 'c', 'problem-solving'],
    evidence: [{ type: 'Programming', label: 'Multi-language Problem Solving', href: '#about' }],
  },
  {
    id: 'c',
    name: 'C',
    code: 'LANG-03',
    category: 'programming',
    summary:
      'Foundational systems programming strengthening memory concepts, pointers, and low-level data structure logic.',
    related: ['java', 'data-structures', 'linux'],
    evidence: [{ type: 'Academic Track', label: 'M.Tech CSE Foundations (SKCET)', href: '#education' }],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    code: 'LANG-04',
    category: 'programming',
    summary: 'Core web language powering interactive React.js interfaces and Node.js backend services.',
    related: ['react', 'node-js', 'html', 'css'],
    evidence: [
      { type: 'Project (2026)', label: 'LivestoCare Full-Stack Platform', href: '#projects' },
    ],
  },
  {
    id: 'html',
    name: 'HTML',
    code: 'UI-02',
    category: 'frontend',
    summary: 'Semantic markup and accessible document structure for modern, SEO-ready web pages.',
    related: ['css', 'react', 'javascript'],
    evidence: [{ type: 'Frontend', label: 'Accessible Web Architecture', href: '#projects' }],
  },
  {
    id: 'css',
    name: 'CSS',
    code: 'UI-03',
    category: 'frontend',
    summary: 'Responsive layouts, clean typography, and structured interface styling for web dashboards.',
    related: ['html', 'react', 'javascript'],
    evidence: [
      {
        type: 'Project (2026)',
        label: 'LivestoCare - Livestock Health & MRL System',
        href: '#projects',
      },
    ],
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    code: 'CON-04',
    category: 'concepts',
    summary:
      'Breaking down complex requirements into logical steps, clean data models, and reliable code.',
    related: ['java', 'data-structures', 'oop', 'python'],
    evidence: [{ type: 'Mindset', label: 'Continuous Technical Practice', href: '#about' }],
  },
  {
    id: 'sdlc',
    name: 'SDLC',
    code: 'CON-05',
    category: 'concepts',
    summary:
      'Structured software delivery from requirements and design to implementation, testing, and iteration.',
    related: ['git', 'github', 'oop', 'spring-boot'],
    evidence: [{ type: 'Certification', label: 'Agile Scrum in Practice', href: '#certifications' }],
  },
  {
    id: 'git',
    name: 'Git',
    code: 'TOOL-01',
    category: 'tools',
    summary: 'Distributed version control for branching, clean commit history, and safe collaboration.',
    related: ['github', 'vs-code', 'sdlc'],
    evidence: [
      {
        type: 'Certification',
        label: 'Introduction to Git & GitHub - GitHub Learning Lab',
        href: '#certifications',
      },
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    code: 'TOOL-02',
    category: 'tools',
    summary: 'Remote repository hosting, versioned project delivery, and collaborative developer workflows.',
    related: ['git', 'sdlc', 'vs-code'],
    evidence: [
      {
        type: 'Certification',
        label: 'Introduction to Git & GitHub - GitHub Learning Lab',
        href: '#certifications',
      },
    ],
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    code: 'TOOL-03',
    category: 'tools',
    summary: 'Primary daily development environment for Java, React.js, Spring Boot, and Git workflows.',
    related: ['git', 'java', 'react'],
    evidence: [{ type: 'Daily Workflow', label: 'Full-Stack Development Setup', href: '#about' }],
  },
  {
    id: 'windows',
    name: 'Windows',
    code: 'OS-01',
    category: 'os',
    summary: 'Primary desktop operating system for full-stack application development and local builds.',
    related: ['linux', 'vs-code', 'git'],
    evidence: [{ type: 'Environment', label: 'Development Workstation', href: '#about' }],
  },
  {
    id: 'linux',
    name: 'Linux',
    code: 'OS-02',
    category: 'os',
    summary: 'Command-line workflows, server environments, and POSIX-friendly development tooling.',
    related: ['windows', 'git', 'c', 'java'],
    evidence: [{ type: 'Environment', label: 'CLI & Server Environments', href: '#about' }],
  },
];

const MODE_FILTERS = [
  { id: 'all', label: 'All (21)' },
  {
    id: 'java-stack',
    label: 'Java & Backend',
    categories: ['programming', 'backend', 'concepts'],
  },
  {
    id: 'web-data',
    label: 'Web & Databases',
    categories: ['frontend', 'database'],
  },
  {
    id: 'tools-os',
    label: 'Tools & OS',
    categories: ['tools', 'os'],
  },
];

/**
 * Innovative interactive Skill Matrix + Live Ecosystem Proof Inspector.
 * Clicking any skill highlights its connected stack neighbors and shows verified applications.
 */
export default function Skills() {
  const [selectedId, setSelectedId] = useState('java');
  const [activeMode, setActiveMode] = useState('all');

  const selectedSkill = useMemo(
    () => SKILL_NODES.find((item) => item.id === selectedId) ?? SKILL_NODES[0],
    [selectedId]
  );

  const visibleSkills = useMemo(() => {
    const mode = MODE_FILTERS.find((m) => m.id === activeMode);
    if (!mode || !mode.categories) return SKILL_NODES;
    return SKILL_NODES.filter((item) => mode.categories.includes(item.category));
  }, [activeMode]);

  const relatedSet = useMemo(
    () => new Set(selectedSkill.related ?? []),
    [selectedSkill]
  );

  const SelectedCategoryIcon = CATEGORY_META[selectedSkill.category]?.icon ?? Code2;

  return (
    <section id="skills" className="border-b border-[var(--border)] py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="Interactive Skill Matrix"
            title="Java-First Engineering Ecosystem"
            subtitle="Select any skill tile to inspect connected technologies and where it is applied across projects and certifications."
          />

          <Reveal delay={60}>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-1 backdrop-blur-xs"
              role="group"
              aria-label="Filter skill matrix"
            >
              {MODE_FILTERS.map((mode) => {
                const selected = activeMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveMode(mode.id)}
                    aria-pressed={selected}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                      selected
                        ? 'bg-[var(--accent)] text-white shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Interactive Split: Architectural Matrix (Left) + Proof Inspector (Right) */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Element Matrix */}
          <Reveal className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {visibleSkills.map((skill) => {
                const isSelected = skill.id === selectedSkill.id;
                const isConnected = relatedSet.has(skill.id);
                const CatIcon = CATEGORY_META[skill.category]?.icon ?? Code2;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isSelected}
                    className={`group relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      skill.flagship ? 'col-span-2 row-span-2 min-h-[146px] p-5' : 'min-h-[86px]'
                    } ${
                      isSelected
                        ? skill.flagship
                          ? 'border-[var(--java-amber)] bg-[var(--java-amber-soft)] shadow-sm ring-1 ring-[var(--java-amber)]'
                          : 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-sm ring-1 ring-[var(--accent)]'
                        : isConnected
                          ? 'border-[var(--java-amber)]/60 bg-[var(--bg-card-hover)] shadow-xs'
                          : 'border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-wider ${
                          isSelected
                            ? skill.flagship
                              ? 'text-[var(--java-amber)]'
                              : 'text-[var(--accent)]'
                            : isConnected
                              ? 'text-[var(--java-amber)]'
                              : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {skill.code}
                      </span>

                      <CatIcon
                        className={`h-3.5 w-3.5 ${
                          isSelected
                            ? skill.flagship
                              ? 'text-[var(--java-amber)]'
                              : 'text-[var(--accent)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-3">
                      {skill.flagship && (
                        <span className="mb-1 inline-flex items-center gap-1 rounded bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--java-amber)]">
                          <Cpu className="h-3 w-3" aria-hidden="true" />
                          PRIMARY SKILL
                        </span>
                      )}

                      <p
                        className={`font-display font-bold tracking-tight text-[var(--text-primary)] ${
                          skill.flagship ? 'text-2xl sm:text-3xl' : 'text-sm'
                        }`}
                      >
                        {skill.name}
                      </p>

                      {skill.flagship && (
                        <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                          OOP · Data Structures · Spring Boot
                        </p>
                      )}
                    </div>

                    {isConnected && !isSelected && (
                      <span
                        className="mt-2 inline-block font-mono text-[9px] font-semibold tracking-wider text-[var(--java-amber)] uppercase"
                      >
                        Linked
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Matrix Legend */}
            <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-[11px] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs border border-[var(--accent)] bg-[var(--accent-soft)]" />
                Selected Skill
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-xs border border-[var(--java-amber)] bg-[var(--java-amber-soft)]" />
                Connected Ecosystem
              </span>
              <span className="text-[var(--text-muted)]">
                Click any tile to trace connections
              </span>
            </div>
          </Reveal>

          {/* Right: Live Skill & Proof Inspector */}
          <Reveal delay={90} className="lg:sticky lg:top-24 lg:col-span-5">
            <InteractiveSurface className="rounded-2xl p-6 sm:p-7">
              <div
                className="pointer-events-none absolute top-0 right-0 left-0 h-[2px]"
                style={{
                  background: 'linear-gradient(90deg, var(--accent), var(--java-amber))',
                }}
                aria-hidden="true"
              />

              {/* Inspector Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                    <SelectedCategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{CATEGORY_META[selectedSkill.category]?.label}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    {selectedSkill.name}
                  </h3>
                </div>

                <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--java-amber)]">
                  {selectedSkill.code}
                </span>
              </div>

              {/* Role Summary */}
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {selectedSkill.summary}
              </p>

              {/* Connected Ecosystem Chips */}
              <div className="mt-6">
                <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Connected Stack ({selectedSkill.related.length})
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedSkill.related.map((relId) => {
                    const relNode = SKILL_NODES.find((n) => n.id === relId);
                    if (!relNode) return null;
                    return (
                      <button
                        key={relNode.id}
                        type="button"
                        onClick={() => setSelectedId(relNode.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <span>{relNode.name}</span>
                        <ArrowRight className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Verified Evidence Links */}
              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Verified Applications &amp; Credentials
                </p>
                <div className="mt-3 space-y-2.5">
                  {selectedSkill.evidence.map((ev) => (
                    <a
                      key={`${ev.type}-${ev.label}`}
                      href={ev.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="flex items-start gap-2.5">
                        {ev.type.includes('Certification') ? (
                          <Award
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--java-amber)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <FolderGit2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <span className="block font-mono text-[10px] font-semibold text-[var(--text-muted)] uppercase">
                            {ev.type}
                          </span>
                          <span className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            {ev.label}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </InteractiveSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
