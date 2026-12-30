import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { personalInfo } from '@/data/personal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import './Contact.css';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOAST_DURATION_MS = 6000;
const ERROR_MESSAGE = 'Unable to send your message right now. Please try again.';

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [devErrorDetail, setDevErrorDetail] = useState<string | null>(null);

  const submittingRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const clearToastTimer = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  const dismissSuccessToast = useCallback(() => {
    clearToastTimer();
    setShowSuccessToast(false);
  }, [clearToastTimer]);

  useEffect(() => clearToastTimer, [clearToastTimer]);

  useEffect(() => {
    if (!showSuccessToast) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissSuccessToast();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSuccessToast, dismissSuccessToast]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      next.name = 'Please enter your name.';
    }
    if (!trimmedEmail) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!trimmedMessage) {
      next.message = 'Please enter a message.';
    }

    return next;
  };

  const handleFieldChange = (field: keyof FormErrors, value: string) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'message') setMessage(value);

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (errorBanner) {
      setErrorBanner(null);
      setDevErrorDetail(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions while a request is already in flight
    if (submittingRef.current || isSubmitting) return;

    setErrorBanner(null);
    setDevErrorDetail(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setIsSubmitting(true);

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();

    const missingEnvVars: string[] = [];
    if (!publicKey) missingEnvVars.push('VITE_EMAILJS_PUBLIC_KEY');
    if (!serviceId) missingEnvVars.push('VITE_EMAILJS_SERVICE_ID');
    if (!templateId) missingEnvVars.push('VITE_EMAILJS_TEMPLATE_ID');

    try {
      if (missingEnvVars.length > 0) {
        const detail = `Missing environment variable(s): ${missingEnvVars.join(', ')}`;
        throw new Error(detail);
      }

      const submittedAt = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      });

      const response = await emailjs.send(
        serviceId!,
        templateId!,
        {
          from_name: name.trim(),
          from_email: email.trim(),
          reply_to: email.trim(),
          message: message.trim(),
          to_email: personalInfo.email,
          submitted_at: submittedAt,
        },
        { publicKey: publicKey! },
      );

      if (response.status !== 200) {
        throw new Error(`EmailJS returned status ${response.status}: ${response.text}`);
      }

      setName('');
      setEmail('');
      setMessage('');
      setShowSuccessToast(true);
      clearToastTimer();
      toastTimerRef.current = window.setTimeout(() => {
        setShowSuccessToast(false);
        toastTimerRef.current = null;
      }, TOAST_DURATION_MS);
    } catch (error: unknown) {
      setShowSuccessToast(false);
      setErrorBanner(ERROR_MESSAGE);

      if (import.meta.env.DEV) {
        let detail = 'Unknown EmailJS error.';
        if (error instanceof Error && error.message) {
          detail = error.message;
        } else if (typeof error === 'object' && error !== null) {
          const maybeStatus = (error as { status?: unknown }).status;
          const maybeText = (error as { text?: unknown }).text;
          if (maybeStatus !== undefined || maybeText !== undefined) {
            detail = `EmailJS error (${String(maybeStatus ?? 'unknown')}): ${String(maybeText ?? 'No details returned')}`;
          }
        }
        setDevErrorDetail(detail);
        console.error('[Contact/EmailJS]', {
          detail,
          missingEnvVars,
          error,
        });
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const github = personalInfo.socials.find((s) => s.platform === 'github');
  const linkedin = personalInfo.socials.find((s) => s.platform === 'linkedin');
  const phoneHref = `tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`;

  const successToast =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {showSuccessToast ? (
              <motion.div
                className="contact-toast"
                role="status"
                aria-live="polite"
                aria-atomic="true"
                initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.34, ease: MOTION_EASE }}
              >
                <div className="contact-toast-body">
                  <span className="contact-toast-icon" aria-hidden="true">
                    <CheckCircle2 size={20} />
                  </span>
                  <div className="contact-toast-copy">
                    <p className="contact-toast-title">Message Sent Successfully!</p>
                    <p className="contact-toast-text">
                      Thank you for reaching out! I&apos;ll get back to you soon. Looking forward
                      to connecting — let&apos;s build something amazing together!
                    </p>
                  </div>
                  <button
                    type="button"
                    className="contact-toast-close"
                    aria-label="Close notification"
                    onClick={dismissSuccessToast}
                  >
                    <X size={15} />
                  </button>
                </div>

                {!reducedMotion ? (
                  <motion.span
                    className="contact-toast-progress"
                    aria-hidden="true"
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: TOAST_DURATION_MS / 1000, ease: 'linear' }}
                  />
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <section id="contact" className="section contact-cinema">
      <div className="contact-horizon-beam" aria-hidden="true" />

      <div className="container contact-cinema-inner">
        <span className="section-eyebrow">07 / Transmission</span>

        <h2 className="contact-headline">
          HAVE AN IDEA?
          <span className="contact-headline-accent gradient-text">
            LET&apos;S BUILD IT.
          </span>
        </h2>

        <div className="contact-cta-row">
          <MagneticButton>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn btn-primary"
            >
              <Mail size={14} />
              {personalInfo.email}
            </a>
          </MagneticButton>
        </div>

        <div className="contact-lower-grid">
          <div className="contact-direct-links">
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row-link"
              >
                <span className="contact-row-meta">
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="contact-row-val">{github.display}</span>
                <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
              </a>
            ) : null}

            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row-link"
              >
                <span className="contact-row-meta">
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="contact-row-val">{linkedin.display}</span>
                <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
              </a>
            ) : null}

            <a href={phoneHref} className="contact-row-link">
              <span className="contact-row-meta">
                <Phone size={16} aria-hidden="true" />
                <span>Phone</span>
              </span>
              <span className="contact-row-val">{personalInfo.phone}</span>
              <ArrowUpRight size={15} className="contact-row-arrow" aria-hidden="true" />
            </a>

            <div className="contact-row-link contact-row-static">
              <span className="contact-row-meta">Location</span>
              <span className="contact-row-val">{personalInfo.location}</span>
            </div>
          </div>

          <form
            className="contact-minimal-form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
          >
            <div className="minimal-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={errors.name ? 'input-invalid' : undefined}
                value={name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                placeholder="Your name"
              />
              {errors.name ? (
                <span id="contact-name-error" className="field-error" role="alert">
                  {errors.name}
                </span>
              ) : null}
            </div>

            <div className="minimal-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={errors.email ? 'input-invalid' : undefined}
                value={email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="you@example.com"
              />
              {errors.email ? (
                <span id="contact-email-error" className="field-error" role="alert">
                  {errors.email}
                </span>
              ) : null}
            </div>

            <div className="minimal-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={errors.message ? 'input-invalid' : undefined}
                value={message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Tell me what you're building..."
              />
              {errors.message ? (
                <span id="contact-message-error" className="field-error" role="alert">
                  {errors.message}
                </span>
              ) : null}
            </div>

            <AnimatePresence>
              {errorBanner ? (
                <motion.div
                  className="contact-error-banner"
                  role="alert"
                  initial={reducedMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <span className="block">{errorBanner}</span>
                    {import.meta.env.DEV && devErrorDetail ? (
                      <span className="contact-error-dev">{devErrorDetail}</span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="contact-error-close"
                    aria-label="Dismiss error message"
                    onClick={() => {
                      setErrorBanner(null);
                      setDevErrorDetail(null);
                    }}
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <button
              type="submit"
              className="btn btn-secondary contact-send-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="contact-spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={13} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {successToast}
    </section>
  );
}
