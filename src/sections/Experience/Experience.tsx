import { SectionHeading } from '@/components/common/SectionHeading';
import { experiences } from '@/data/experience';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section experience-editorial">
      <div className="container">
        <SectionHeading
          eyebrow="04 / Leadership"
          title="EXPERIENCE"
          subtitle="Driving technical culture, hackathons, and student engineering initiatives."
        />

        <div className="timeline-track">
          <div className="timeline-spine" aria-hidden="true">
            <div className="timeline-spine-fill" />
          </div>

          {experiences.map((item) => (
            <article key={item.id} className="timeline-entry">
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-node" />
              </div>

              <div className="timeline-index-col">
                <span className="timeline-giant-num">{item.index}</span>
                <span className="timeline-kind">{item.type}</span>
                <span className="timeline-period">{item.period}</span>
              </div>

              <div className="timeline-detail-col">
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.organization}</p>

                <ul className="timeline-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="timeline-highlight-row">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
