import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import {
  EarlyAccessRole,
  EarlyAccessResult,
  submitEarlyAccessRequest,
  validateEarlyAccessEmail,
} from '../services/earlyAccess';

const ROLES: EarlyAccessRole[] = [
  'Engineering',
  'Security',
  'Leadership',
  'Operations',
];

export const EarlyAccessSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<EarlyAccessRole>('Engineering');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<EarlyAccessResult | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateEarlyAccessEmail(email);
    if (validationError) {
      setFieldError(validationError);
      setSubmitError(null);
      return;
    }

    setFieldError(null);
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await submitEarlyAccessRequest(email, role);
      setResult(response);
      setEmail('');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to send your request right now. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="early-access"
      aria-labelledby="early-access-heading"
      className="scroll-mt-20 border-y border-black/15 bg-[#ECECEF] py-14 transition-colors duration-150 dark:border-white/15 dark:bg-[#141418] sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <p className="tech-kicker text-ink-muted dark:text-zinc-400">
              EARLY ACCESS · AIRLOCK 1.1
            </p>
            <h2
              id="early-access-heading"
              className="editorial-serif mt-3 text-[32px] font-normal leading-[1.12] text-ink dark:text-zinc-100 sm:text-[42px]"
            >
              Follow the Airlock 1.1 release.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-ink-secondary dark:text-zinc-300">
              Get product updates and early-access announcements as we prepare Airlock
              1.1 for production.
            </p>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="border border-black/15 bg-white p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-8">
              {result ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-4 py-2"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-ink dark:text-zinc-100"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
                        EARLY ACCESS REQUEST CONFIRMED
                      </p>
                      <h3 className="mt-1 text-[18px] font-semibold text-ink dark:text-zinc-100">
                        Your interest in Airlock 1.1 has been submitted.
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary dark:text-zinc-300">
                        Submitted for{' '}
                        <span className="font-mono text-[13px] font-medium text-ink dark:text-zinc-100">
                          {result.submission.email}
                        </span>{' '}
                        ({result.submission.role}). {result.message}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-black/10 pt-4 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-ink underline underline-offset-4 transition-opacity hover:opacity-75 dark:text-zinc-100"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <label
                        htmlFor="early-access-email"
                        className="block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-secondary dark:text-zinc-300"
                      >
                        Work Email
                      </label>
                      <input
                        id="early-access-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldError) setFieldError(null);
                          if (submitError) setSubmitError(null);
                        }}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(fieldError)}
                        aria-describedby={
                          fieldError ? 'early-access-email-error' : undefined
                        }
                        className={`mt-2 block w-full rounded-[4px] border bg-white px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-ink-subtle transition-colors dark:bg-[#17171B] dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
                          fieldError
                            ? 'border-ink ring-1 ring-ink dark:border-zinc-100 dark:ring-zinc-100'
                            : 'border-black/20 hover:border-black/40 focus:border-ink dark:border-white/20 dark:hover:border-white/40 dark:focus:border-zinc-100'
                        }`}
                      />
                    </div>

                    <div className="sm:col-span-5">
                      <label
                        htmlFor="early-access-role"
                        className="block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-secondary dark:text-zinc-300"
                      >
                        Role
                      </label>
                      <select
                        id="early-access-role"
                        name="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as EarlyAccessRole)}
                        className="mt-2 block w-full rounded-[4px] border border-black/20 bg-white px-3.5 py-2.5 text-[14.5px] text-ink transition-colors hover:border-black/40 focus:border-ink dark:border-white/20 dark:bg-[#17171B] dark:text-zinc-100 dark:hover:border-white/40 dark:focus:border-zinc-100"
                      >
                        {ROLES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {fieldError && (
                    <p
                      id="early-access-email-error"
                      role="alert"
                      className="font-mono text-[12px] text-ink dark:text-zinc-100"
                    >
                      {fieldError}
                    </p>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-black/20 bg-surface-subtle p-3.5 text-[13px] text-ink dark:border-white/20 dark:bg-[#17171B] dark:text-zinc-100"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink dark:text-zinc-100"
                        aria-hidden="true"
                      />
                      <p className="font-medium">{submitError}</p>
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-4 dark:border-white/10 sm:flex-row sm:items-center">
                    <p className="text-[12.5px] text-ink-muted dark:text-zinc-400">
                      Release notes, technical previews, and Airlock 1.1 onboarding updates.
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={isSubmitting}
                      className="w-full shrink-0 sm:w-auto"
                    >
                      <span>{isSubmitting ? 'Submitting...' : 'Request Early Access'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
