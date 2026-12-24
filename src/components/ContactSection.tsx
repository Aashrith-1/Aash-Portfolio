import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, FileDown } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolio';
import { FadeIn } from './ui/FadeIn';
import { ContactButton } from './ui/Buttons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm({ name, email, message });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedHref(null);
      return;
    }

    const href = buildMailtoHref(PROFILE.email, { name, email, message });
    setSubmittedHref(href);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-30 w-full border-t border-[#D7E2EA]/15 bg-[#0C0C0C] px-5 pt-24 pb-12 text-[#D7E2EA] sm:px-8 md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0} y={32}>
          <h2
            id="contact-heading"
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 132px)' }}
          >
            Let&rsquo;s Connect
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-lg font-light leading-relaxed text-[#D7E2EA]/85">
                Open to AI/ML, Data Engineering, and Full-Stack opportunities, research collaborations, and select creative 3D web builds.
              </p>

              <div className="space-y-4 border-t border-[#D7E2EA]/15 pt-6">
                <div>
                  <span className="block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/65">
                    Email
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-lg font-medium text-[#D7E2EA] underline-offset-4 hover:underline sm:text-xl"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-xs uppercase tracking-wider text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BBCCD7]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/65">
                    Phone
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 block text-lg font-medium text-[#D7E2EA] tabular-nums underline-offset-4 hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div>
                  <span className="block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/65">
                    Location
                  </span>
                  <p className="mt-1 text-base font-light text-[#D7E2EA]/90">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-[#D7E2EA]/15 pt-6">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity hover:opacity-70"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#D7E2EA]/30">
                ·
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity hover:opacity-70"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#D7E2EA]/30">
                ·
              </span>
              <a
                href={PROFILE.resumeUrl}
            download="Aashrith_Pandala_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity hover:opacity-70"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-[32px] border border-[#D7E2EA]/20 bg-[#121418] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Lee"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-4 py-3 text-base font-light text-[#D7E2EA] placeholder:text-[#646973] focus:border-[#BBCCD7] focus:outline-none"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-[#F2B8B5]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-4 py-3 text-base font-light text-[#D7E2EA] placeholder:text-[#646973] focus:border-[#BBCCD7] focus:outline-none"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-[#F2B8B5]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#BBCCD7]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full resize-none rounded-2xl border border-[#D7E2EA]/20 bg-[#0C0C0C] px-4 py-3 text-base font-light text-[#D7E2EA] placeholder:text-[#646973] focus:border-[#BBCCD7] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-[#F2B8B5]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <ContactButton type="submit" label="Prepare Email" />
              <span className="text-xs font-light text-[#BBCCD7]/65">
                Opens your default mail app directly.
              </span>
            </div>

            {submittedHref && (
              <div
                role="status"
                className="rounded-2xl border border-[#BBCCD7]/30 bg-[#0C0C0C] p-4 text-sm font-light text-[#D7E2EA]"
              >
                Draft ready for <span className="font-medium">{PROFILE.email}</span>.{' '}
                <a
                  href={submittedHref}
                  className="font-medium text-[#BBCCD7] underline underline-offset-4 hover:text-white"
                >
                  Click here to send in your email app
                </a>
                .
              </div>
            )}
          </form>
        </div>

        {/* Quiet Copyright Line */}
        <div className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-[#D7E2EA]/12 pt-8 text-xs font-light uppercase tracking-widest text-[#BBCCD7]/55 sm:flex-row">
          <span>&copy; 2026 {PROFILE.fullName}</span>
          <a href="#top" className="transition-colors hover:text-[#D7E2EA]">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
