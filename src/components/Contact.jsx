import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_SECTION, PERSONAL_INFO } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Editorial Contact section with direct email copy, social links, and accessible form.
 */
export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('');
      return;
    }

    const subjectText = formData.subject.trim()
      ? formData.subject.trim()
      : `Portfolio Inquiry from ${formData.name.trim()}`;
    const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    setStatusMessage(
      `Thanks, ${formData.name.trim()}! Your default email client has been opened to send your message to ${PERSONAL_INFO.email}.`
    );
    setFormData(INITIAL_FORM);
    setErrors({});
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

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <p className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                Direct Contact
              </p>

              {/* Email row with Copy */}
              <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                      EMAIL
                    </span>
                    <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">
                      {PERSONAL_INFO.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[var(--java-amber)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone row */}
              <a
                href={PERSONAL_INFO.phoneHref}
                className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--java-amber-soft)] text-[var(--java-amber)]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                    PHONE
                  </span>
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    {PERSONAL_INFO.phone}
                  </span>
                </span>
              </a>

              {/* Location */}
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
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

              {/* Social Links */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Accessible Contact Form */}
          <Reveal delay={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-semibold text-[var(--text-secondary)] uppercase"
                  >
                    Name <span className="text-[var(--java-amber)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs font-medium"
                      style={{ color: 'var(--error-text)' }}
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-semibold text-[var(--text-secondary)] uppercase"
                  >
                    Email <span className="text-[var(--java-amber)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs font-medium"
                      style={{ color: 'var(--error-text)' }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-semibold text-[var(--text-secondary)] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Java Developer Opportunity / Technical Collaboration"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold text-[var(--text-secondary)] uppercase"
                >
                  Message <span className="text-[var(--java-amber)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message..."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs font-medium"
                    style={{ color: 'var(--error-text)' }}
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-xl border px-4 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--success-bg)',
                    borderColor: 'var(--success-border)',
                    color: 'var(--success-text)',
                  }}
                >
                  {statusMessage}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Direct mailto: {PERSONAL_INFO.email}
                </p>

                <button
                  type="submit"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
