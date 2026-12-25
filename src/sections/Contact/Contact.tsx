import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { personalInfo } from '@/data/personal';
import './Contact.css';

export function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Idea / Inquiry from ${name.trim() || 'Portfolio Visitor'}`,
    );
    const body = encodeURIComponent(
      [name.trim() ? `From: ${name.trim()}` : '', '', message.trim()]
        .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
        .join('\n'),
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const github = personalInfo.socials.find((s) => s.platform === 'github');
  const linkedin = personalInfo.socials.find((s) => s.platform === 'linkedin');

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

            <div className="contact-row-link contact-row-static">
              <span className="contact-row-meta">Location</span>
              <span className="contact-row-val">{personalInfo.location}</span>
            </div>
          </div>

          <form className="contact-minimal-form" onSubmit={handleSubmit}>
            <div className="minimal-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>

            <div className="minimal-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building..."
              />
            </div>

            <button type="submit" className="btn btn-secondary contact-send-btn">
              Open Mail Client
              <Send size={13} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
