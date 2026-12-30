import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { certifications, type CertificationItem } from '@/data/certifications';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import './Certifications.css';

export function Certifications() {
  const reducedMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="section certifications-showcase">
      <div className="container">
        <SectionHeading
          eyebrow="06 / Credentials"
          title="CERTIFICATIONS"
          subtitle="Verified coursework and professional credentials issued by Google and Coursera."
        />

        <div className="cert-gallery">
          {certifications.map((cert) => (
            <article key={cert.id} className="cert-card cert-row">
              <div className="cert-foil-sheen" aria-hidden="true" />

              <button
                type="button"
                className="cert-frame cert-frame-link"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View ${cert.title} certificate`}
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.imageAlt}
                  width={cert.width}
                  height={cert.height}
                  loading="lazy"
                  decoding="async"
                  className="cert-frame-img"
                />
              </button>

              <div className="cert-content">
                <div className="cert-meta-line">
                  <span className="cert-index">{cert.index}</span>
                  <span className="cert-issuer-meta">
                    <span className="cert-issuer-tag">{cert.issuer}</span>
                    <span className="cert-period">{cert.period}</span>
                  </span>
                </div>

                <h3 className="cert-name">{cert.title}</h3>

                <div className="cert-actions">
                  <button
                    type="button"
                    className="cert-btn cert-btn-primary"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <Eye size={13} />
                    View Certificate
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Large Responsive Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            className="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} certificate preview`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="cert-modal-panel"
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="cert-modal-head">
                <div className="min-w-0">
                  <span className="cert-issuer-tag">{selectedCert.issuer}</span>
                  <h3 className="cert-modal-title">{selectedCert.title}</h3>
                </div>
                <button
                  type="button"
                  className="cert-modal-close"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="cert-modal-image-wrap">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.imageAlt}
                  width={selectedCert.width}
                  height={selectedCert.height}
                  className="cert-modal-img"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
