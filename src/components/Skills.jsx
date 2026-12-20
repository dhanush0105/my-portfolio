import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  GitBranch,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import {
  ALL_DECK_SKILLS,
  DECK_GROUPS,
  DECK_SKILL_BY_ID,
  DECK_SKILL_BY_NAME,
} from '../data/skillsBlueprint';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  code: Code2,
  cpu: Cpu,
  database: Database,
  git: GitBranch,
  layers: Layers,
  server: Server,
  terminal: Terminal,
};

const TOKEN_CLASSES = {
  kw: 'text-[#e8835c]',
  fn: 'text-[#f2c68d]',
  type: 'text-[#7fd1c2]',
  str: 'text-[#b7e2a8]',
  ann: 'text-[#f0a575]',
  num: 'text-[#e6b89c]',
  cmt: 'text-[#9e9286] italic',
  plain: 'text-[#f5efe6]',
};

/**
 * Tactile mechanical keycap button with physical press elevation and status LED.
 */
function TactileSkillKey({ skill, isSelected, isPaired, onSelect }) {
  const Icon = ICON_MAP[skill.iconKey] ?? Code2;

  let keySurface =
    'translate-y-0 border-[var(--border-strong)] border-b-[4px] border-b-[#c7baa9] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs hover:-translate-y-0.5 hover:border-[var(--accent)] hover:border-b-[var(--accent)] hover:bg-[var(--bg-card-hover)]';
  let ledClass = 'bg-[var(--border-strong)]';
  let indexClass = 'text-[var(--text-muted)]';
  let iconClass = 'text-[var(--accent)]';

  if (isSelected) {
    keySurface =
      'translate-y-[3px] border-[#1f1b18] border-b-[1px] bg-[#1f1b18] text-[#f5efe6] shadow-none ring-2 ring-[#b8502b]/45';
    ledClass = 'bg-[#e8835c] shadow-[0_0_8px_rgba(232,131,92,0.9)]';
    indexClass = 'text-[#b8ab9c]';
    iconClass = 'text-[#e8835c]';
  } else if (isPaired) {
    keySurface =
      'translate-y-0 border-[var(--java-amber)] border-b-[4px] border-b-[var(--java-amber)] bg-[var(--bg-card-hover)] text-[var(--text-primary)] shadow-xs ring-1 ring-[var(--java-amber)]/30';
    ledClass = 'bg-[var(--java-amber)] shadow-[0_0_6px_rgba(38,83,76,0.55)]';
    iconClass = 'text-[var(--java-amber)]';
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(skill.id)}
      aria-pressed={isSelected}
      className={`group relative flex min-h-[78px] flex-col justify-between rounded-xl border px-3 py-2.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${keySurface}`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className={`font-mono text-[10px] font-semibold tabular-nums ${indexClass}`}>
          {skill.index}
        </span>
        <span className={`h-2 w-2 rounded-full transition-all ${ledClass}`} aria-hidden="true" />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <Icon className={`h-3.5 w-3.5 shrink-0 ${iconClass}`} aria-hidden="true" />
        <span className="font-display text-sm font-bold leading-snug">{skill.name}</span>
      </div>
    </button>
  );
}

/**
 * Tactile Mechanical Keycap Deck paired with an adaptive, precision-aligned right-side Specification Folio.
 */
export default function Skills() {
  const [selectedId, setSelectedId] = useState(ALL_DECK_SKILLS[0].id);
  const [activeGroup, setActiveGroup] = useState('all');

  const selectedSkill = useMemo(
    () => DECK_SKILL_BY_ID[selectedId] ?? ALL_DECK_SKILLS[0],
    [selectedId]
  );

  const selectedIndex = useMemo(
    () => ALL_DECK_SKILLS.findIndex((skill) => skill.id === selectedSkill.id),
    [selectedSkill.id]
  );

  const pairedNameSet = useMemo(
    () => new Set((selectedSkill.related ?? []).map((name) => name.toLowerCase())),
    [selectedSkill]
  );

  const visibleGroups = useMemo(
    () =>
      activeGroup === 'all'
        ? DECK_GROUPS
        : DECK_GROUPS.filter((group) => group.id === activeGroup),
    [activeGroup]
  );

  const handleGroupChange = (groupId) => {
    setActiveGroup(groupId);
    if (groupId !== 'all') {
      const targetGroup = DECK_GROUPS.find((group) => group.id === groupId);
      if (targetGroup && !targetGroup.skills.some((skill) => skill.id === selectedId)) {
        setSelectedId(targetGroup.skills[0].id);
      }
    }
  };

  const handleSelectByName = (skillName) => {
    const target = DECK_SKILL_BY_NAME[skillName.toLowerCase()];
    if (!target) return;
    setSelectedId(target.id);
    if (activeGroup !== 'all' && target.groupId !== activeGroup) {
      setActiveGroup('all');
    }
  };

  const handleStep = (delta) => {
    const nextIdx = (selectedIndex + delta + ALL_DECK_SKILLS.length) % ALL_DECK_SKILLS.length;
    const nextSkill = ALL_DECK_SKILLS[nextIdx];
    setSelectedId(nextSkill.id);
    if (activeGroup !== 'all' && nextSkill.groupId !== activeGroup) {
      setActiveGroup('all');
    }
  };

  const SelectedIcon = ICON_MAP[selectedSkill.iconKey] ?? Code2;

  return (
    <section id="skills" className="border-b border-[var(--border)] py-22 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="Technical Stack"
            title="Interactive Skill Keydeck"
            subtitle="Press any key to inspect its code pattern, engineering role, and connected tools across the stack."
          />

          <Reveal delay={60}>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#e8835c]" aria-hidden="true" />
                Selected Key
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--java-amber)]" aria-hidden="true" />
                Works Together
              </span>
            </div>
          </Reveal>
        </div>

        {/* Category Filter Strip */}
        <Reveal delay={75}>
          <div
            className="mt-10 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-2 shadow-xs"
            role="group"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              onClick={() => handleGroupChange('all')}
              aria-pressed={activeGroup === 'all'}
              className={`rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                activeGroup === 'all'
                  ? 'bg-[#1f1b18] text-[#f5efe6]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
              }`}
            >
              All ({ALL_DECK_SKILLS.length})
            </button>

            {DECK_GROUPS.map((group) => {
              const active = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleGroupChange(group.id)}
                  aria-pressed={active}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Split Deck (7) + Adaptive Specification Box (5) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Machined Keydeck Chassis */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-inner sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 font-mono text-[11px]">
                <span className="font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  KEYDECK // {ALL_DECK_SKILLS.length} MODULES
                </span>
                <span className="text-[var(--text-muted)]">
                  Active: {selectedSkill.name} ({selectedSkill.related.length} linked)
                </span>
              </div>

              <div className="space-y-5">
                {visibleGroups.map((group) => (
                  <div key={group.id}>
                    <div className="mb-2.5 flex items-center justify-between">
                      <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[10px] text-[var(--text-muted)] tabular-nums">
                        {String(group.skills.length).padStart(2, '0')} keys
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                      {group.skills.map((skill) => {
                        const isSelected = selectedSkill.id === skill.id;
                        const isPaired =
                          !isSelected && pairedNameSet.has(skill.name.toLowerCase());

                        return (
                          <TactileSkillKey
                            key={skill.id}
                            skill={skill}
                            isSelected={isSelected}
                            isPaired={isPaired}
                            onSelect={setSelectedId}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Keystroke Connection Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                <span>
                  {selectedSkill.index} - {selectedSkill.name} pairs with{' '}
                  <span className="text-[var(--text-primary)]">
                    {selectedSkill.related.slice(0, 3).join(', ')}
                    {selectedSkill.related.length > 3 ? ` +${selectedSkill.related.length - 3}` : ''}
                  </span>
                </span>
                <span>Click any key</span>
              </div>
            </div>
          </Reveal>

          {/* Right: Adaptive, Precision-Aligned Specification Box */}
          <Reveal delay={90} className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="surface-card overflow-hidden rounded-3xl">
              {/* Top Aligned Header + Fixed-Width Stepper */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3.5 sm:px-6">
                <span className="min-w-0 flex-1 font-mono text-[11px] font-semibold leading-snug tracking-wider text-[var(--accent)] uppercase">
                  KEY {selectedSkill.index} - {selectedSkill.domain}
                </span>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous skill"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-11 text-center font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {String(selectedIndex + 1).padStart(2, '0')}/{ALL_DECK_SKILLS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next skill"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Adaptive Body Content */}
              <div key={selectedSkill.id} className="animate-skill-in space-y-5 p-5 sm:p-6">
                {/* Identity Row */}
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl font-bold leading-tight text-[var(--text-primary)]">
                      {selectedSkill.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                      {selectedSkill.role}
                    </p>
                  </div>
                </div>

                {/* Aligned 2-Column Specification Metadata */}
                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                      Category
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-[var(--text-primary)]">
                      {selectedSkill.domain}
                    </span>
                  </div>
                  <div className="min-w-0 border-l border-[var(--border)] pl-3">
                    <span className="block font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                      Focus Area
                    </span>
                    <span className="mt-0.5 block text-xs font-semibold text-[var(--text-primary)]">
                      {selectedSkill.focusArea}
                    </span>
                  </div>
                </div>

                {/* Balanced Description */}
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedSkill.summary}
                </p>

                {/* Adaptive Espresso Code Specimen */}
                <div className="overflow-hidden rounded-2xl border border-[#1f1b18]/20 bg-[#1f1b18] text-[#f5efe6]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
                    <span className="min-w-0 truncate font-mono text-[11px] font-medium text-[#e7dccf]">
                      {selectedSkill.fileName}
                    </span>
                    <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f2c68d]">
                      {selectedSkill.code}
                    </span>
                  </div>

                  <div className="space-y-0.5 px-4 py-3 font-mono text-xs leading-relaxed">
                    {selectedSkill.codeLines.map((tokens, lineIdx) => (
                      <div key={lineIdx} className="grid grid-cols-[1.25rem_1fr] gap-2">
                        <span className="select-none text-right text-[11px] text-[#6d6257] tabular-nums">
                          {lineIdx + 1}
                        </span>
                        <span className="min-w-0 whitespace-pre-wrap break-words">
                          {tokens.map((tok, tokIdx) => (
                            <span
                              key={tokIdx}
                              className={TOKEN_CLASSES[tok.t] ?? TOKEN_CLASSES.plain}
                            >
                              {tok.v}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Paired Technologies */}
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    Works With ({selectedSkill.related.length})
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {selectedSkill.related.map((relName) => (
                      <button
                        key={relName}
                        type="button"
                        onClick={() => handleSelectByName(relName)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <span>{relName}</span>
                        <ArrowRight className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Verified Proof Anchor */}
                {selectedSkill.proof && (
                  <div className="border-t border-[var(--border)] pt-4">
                    <a
                      href={selectedSkill.proof.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {selectedSkill.proof.type.includes('Certification') ? (
                          <Award
                            className="h-4 w-4 shrink-0 text-[var(--java-amber)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <FolderGit2
                            className="h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-semibold text-[var(--text-muted)] uppercase">
                            {selectedSkill.proof.type}
                          </span>
                          <span className="block truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            {selectedSkill.proof.label}
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
