import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { CursorSphere } from '../components/CursorSphere';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact section with accessible validation, optional serverless POST endpoint
 * (VITE_CONTACT_ENDPOINT), and honest mailto/copy fallback when no endpoint is set.
 */
export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (values) => {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = 'Please write a message of at least 15 characters.';
    }
    return next;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const buildFormattedMessage = () =>
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;

  const handleCopyMessage = async () => {
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopied(true);
      setStatus({
        type: 'success',
        message: 'Formatted message copied to your clipboard. Paste it into your email client anytime.',
      });
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setStatus({
        type: 'error',
        message: 'Clipboard access was blocked by the browser. Please copy manually or use the email draft button.',
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before sending.' });
      return;
    }

    // Option A: Real serverless endpoint (Formspree / Web3Forms / custom webhook)
    if (profile.contactEndpoint) {
      setSubmitting(true);
      setStatus({ type: 'idle', message: '' });
      try {
        const res = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setForm(INITIAL_FORM);
      } catch (err) {
        setStatus({
          type: 'error',
          message: `Unable to reach the contact endpoint (${err.message}). Please try again or use your email client below.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Option B: Honest client-side mailto draft when no serverless endpoint is configured yet
    const mailtoHref = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(buildFormattedMessage())}`;
    window.location.href = mailtoHref;
    setStatus({
      type: 'info',
      message: profile.contact.emailIsPlaceholder
        ? 'Opened your email draft with placeholder recipient (replace email in src/data/profile.js or set VITE_CONTACT_ENDPOINT for direct submissions).'
        : `Opened your default email app addressed to ${profile.contact.email}.`,
    });
  };

  return (
    <section id="contact" className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center mb-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-orange-400 mb-3">
              08 · Contact
            </p>
            <h2 className="font-condensed text-5xl sm:text-6xl lg:text-7xl font-extrabold italic uppercase leading-[0.9] tracking-tight">
              <span className="text-ink block">Let&apos;s Build</span>
              <span className="text-gradient block">Something Bold.</span>
            </h2>
            <p className="mt-4 text-base text-muted max-w-xl leading-relaxed">
              Open to internships, collaborative student builds, and entry-level Python/web development opportunities.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <CursorSphere />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left info column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xl font-bold text-ink">
                Direct Links
              </h3>
                <p className="text-sm text-muted leading-relaxed">
                  GitHub, LinkedIn, and email are connected directly below. Edit anytime in{' '}
                  <code className="font-mono text-xs text-ink">src/data/profile.js</code>.
                </p>

              <div className="space-y-3 pt-1">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface-elevated p-4 hover:border-accent-blue/50 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-accent-crimson">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                      Email {profile.contact.emailIsPlaceholder ? '(Placeholder)' : ''}
                    </p>
                    <p className="text-sm font-medium text-ink truncate">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface-elevated p-4 hover:border-accent-blue/50 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-accent-coral">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-rose-400">
                      GitHub (Verified)
                    </p>
                    <p className="text-sm font-medium text-ink truncate">
                      github.com/{profile.contact.githubHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface-elevated p-4 hover:border-accent-blue/50 transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                      LinkedIn {profile.contact.linkedinIsPlaceholder ? '(Placeholder)' : ''}
                    </p>
                    <p className="text-sm font-medium text-ink truncate">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface-elevated p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-accent-silver">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">{profile.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right form column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-subtle mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-surface-elevated px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition-colors ${
                      errors.name ? 'border-amber-400/85' : 'border-line focus:border-accent-crimson'
                    }`}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-subtle mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-surface-elevated px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition-colors ${
                      errors.email ? 'border-amber-400/85' : 'border-line focus:border-accent-crimson'
                    }`}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-amber-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-subtle mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Internship inquiry / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-surface-elevated px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition-colors ${
                    errors.subject ? 'border-amber-400/85' : 'border-line focus:border-accent-crimson'
                  }`}
                />
                {errors.subject ? (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-amber-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-subtle">
                    Message
                  </label>
                  <span className="font-mono text-[10.5px] text-subtle">
                    {form.message.length} chars
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me about the opportunity, project idea, or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-surface-elevated px-4 py-3 text-sm text-ink placeholder:text-subtle focus:outline-none transition-colors ${
                    errors.message ? 'border-amber-400/85' : 'border-line focus:border-accent-crimson'
                  }`}
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-amber-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Feedback banner */}
              {status.type !== 'idle' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                      : status.type === 'error'
                        ? 'border-amber-400/45 bg-amber-500/10 text-amber-300'
                        : 'border-orange-400/40 bg-orange-500/10 text-orange-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <p>{status.message}</p>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? 'Sending...'
                    : profile.contactEndpoint
                      ? 'Send Message'
                      : 'Open Email Draft'}
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="btn-ghost inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-accent-blue" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>
              {!profile.contactEndpoint ? (
                <p className="text-[11.5px] text-subtle">
                  Want direct in-page submissions? Add a Formspree or Web3Forms URL to{' '}
                  <code className="font-mono text-ink">VITE_CONTACT_ENDPOINT</code> in{' '}
                  <code className="font-mono text-ink">.env</code>.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
