import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
} from '../data/portfolioData';

/**
 * Clean ATS-aligned Resume Preview modal with isolated print support and direct PDF download.
 */
export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('resume-printing');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('resume-printing');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-bold text-[var(--text-primary)]">
              Resume Preview - {PERSONAL_INFO.name}
            </h2>
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              {PERSONAL_INFO.primaryRole} | {PERSONAL_INFO.secondaryRole}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>

            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div id="resume-print-sheet" className="overflow-y-auto p-6 sm:p-8">
          <div className="border-b border-[var(--border)] pb-4">
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">{PERSONAL_INFO.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">
              {PERSONAL_INFO.primaryRole} | {PERSONAL_INFO.secondaryRole}
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
              {PERSONAL_INFO.location} · {PERSONAL_INFO.email} · github.com/dhanush0105 ·
              linkedin.com/in/dhanushm0105
            </p>
          </div>

          <div className="mt-5 space-y-5 text-sm text-[var(--text-secondary)]">
            <section>
              <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                Professional Summary
              </h4>
              <p className="mt-1.5 leading-relaxed">{ABOUT_PARAGRAPHS.join(' ')}</p>
            </section>

            <section>
              <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                Education
              </h4>
              <div className="mt-1.5 flex flex-wrap justify-between gap-2">
                <p className="font-semibold text-[var(--text-primary)]">{EDUCATION.institution}</p>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {EDUCATION.period}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {EDUCATION.degree} - {EDUCATION.location}
              </p>
            </section>

            <section>
              <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                Technical Skills
              </h4>
              <div className="mt-2 grid gap-1.5 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <p key={cat.id}>
                    <span className="font-semibold text-[var(--text-primary)]">{cat.title}: </span>
                    <span>{cat.items.map((item) => item.name).join(', ')}</span>
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                Projects
              </h4>
              <div className="mt-2 space-y-3">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-semibold text-[var(--text-primary)]">{project.title}</p>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {project.year}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[var(--accent)]">
                      Technologies: {project.technologies.join(', ')}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {project.description} Features: {project.features.join(', ')}.
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                  Certifications
                </h4>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.title}>{cert.title}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs font-bold tracking-wider text-[var(--java-amber)] uppercase">
                  Soft Skills &amp; Languages
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed">{SOFT_SKILLS.join(', ')}.</p>
                <p className="mt-1 text-xs text-[var(--text-primary)]">
                  <span className="font-semibold">Languages: </span>
                  {LANGUAGES.map((l) => l.name).join(', ')}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
