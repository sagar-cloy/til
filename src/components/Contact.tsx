import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactValidation';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedMessage, setSubmittedMessage] =
    useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy for restricted clipboard permissions
      const input = document.createElement('input');
      input.value = PROFILE.contact.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleFieldChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(values);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedMessage(result.sanitized);
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/[0.06] bg-[#070C1B]/55"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <p className="text-sm text-[#93C5FD]">06. Contact</p>
          <h2
            id="contact-heading"
            className="mt-2 max-w-xl font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-[#F1F5F9]"
          >
            Let&apos;s connect and build something meaningful.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Direct channels */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="max-w-[44ch] text-[15px] leading-relaxed text-[#A1B0C8]">
                  Open to collaborating on student engineering projects, open-source
                  contributions, internships, and conversations around AI &amp; ML.
                </p>

                <ul className="mt-9 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {/* Email row with mailto + copy action */}
                  <li className="flex items-center justify-between gap-4 py-5">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#93C5FD]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs text-[#7C8EA8]">Email</p>
                        <a
                          href={`mailto:${PROFILE.contact.email}`}
                          className="block truncate text-sm font-semibold text-[#F1F5F9] transition-colors hover:text-[#93C5FD]"
                        >
                          {PROFILE.contact.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copied ? 'Email copied to clipboard' : 'Copy email address'
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:border-[#60A5FA]/50 hover:bg-white/[0.08] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#A1B0C8]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </li>

                  {/* GitHub row */}
                  <li>
                    <a
                      href={PROFILE.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <Github
                          className="h-4 w-4 shrink-0 text-[#93C5FD]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-[#7C8EA8]">GitHub</p>
                          <p className="truncate text-sm font-semibold text-[#F1F5F9] transition-colors group-hover:text-[#93C5FD]">
                            {PROFILE.contact.githubHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F1F5F9]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>

                  {/* LinkedIn row */}
                  <li>
                    <a
                      href={PROFILE.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-5 transition-colors"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <Linkedin
                          className="h-4 w-4 shrink-0 text-[#C4B5FD]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-[#7C8EA8]">LinkedIn</p>
                          <p className="truncate text-sm font-semibold text-[#F1F5F9] transition-colors group-hover:text-[#C4B5FD]">
                            {PROFILE.contact.linkedinHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F1F5F9]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>

              <p className="mt-6 text-xs text-[#7C8EA8]">
                {PROFILE.contact.emailNote}. Social URLs use placeholders ready for
                your live profiles.
              </p>
            </div>

            {/* Right column: Validated contact form */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#0B1120] p-6 sm:p-8 lg:col-span-7">
              {submittedMessage ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col justify-between py-2"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/35 bg-[#2563EB]/15 text-[#93C5FD]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-[#F1F5F9]">
                      Message prepared for Sagar
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1B0C8]">
                      Thanks, {submittedMessage.name}. Your note passed validation and
                      is ready to send directly via your email client.
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
                      <div>
                        <dt className="text-xs text-[#7C8EA8]">From</dt>
                        <dd className="mt-0.5 text-[#E2E8F0]">
                          {submittedMessage.name} · {submittedMessage.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#7C8EA8]">Subject</dt>
                        <dd className="mt-0.5 text-[#E2E8F0]">
                          {submittedMessage.subject}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#7C8EA8]">Message</dt>
                        <dd className="mt-0.5 whitespace-pre-wrap text-[#A1B0C8]">
                          {submittedMessage.message}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
                        submittedMessage.subject
                      )}&body=${encodeURIComponent(
                        `From: ${submittedMessage.name} (${submittedMessage.email})\n\n${submittedMessage.message}`
                      )}`}
                      className="btn-primary-gradient inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#E2E8F0] whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.08] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#CBD5E1]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Alex Verma"
                        className="mt-2 block w-full rounded-lg border border-white/[0.12] bg-[#060A17] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#60A5FA] focus:outline-none"
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#FCA5A5]"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#CBD5E1]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="alex@example.com"
                        className="mt-2 block w-full rounded-lg border border-white/[0.12] bg-[#060A17] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#60A5FA] focus:outline-none"
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#FCA5A5]"
                        >
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#CBD5E1]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      placeholder="Project collaboration or opportunity"
                      className="mt-2 block w-full rounded-lg border border-white/[0.12] bg-[#060A17] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                    {errors.subject ? (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FCA5A5]"
                      >
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#CBD5E1]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Share a brief note about what you'd like to discuss..."
                      className="mt-2 block w-full resize-y rounded-lg border border-white/[0.12] bg-[#060A17] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#64748B] transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FCA5A5]"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="btn-primary-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
