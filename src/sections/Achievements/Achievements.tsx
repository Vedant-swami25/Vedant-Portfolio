import { SectionHeading } from '@/components/common/SectionHeading';
import { achievements } from '@/data/achievements';
import './Achievements.css';

export function Achievements() {
  return (
    <section id="achievements" className="section achievements-gallery">
      <div className="container">
        <SectionHeading
          eyebrow="05 / Recognition"
          title="ACHIEVEMENTS"
          subtitle="Hackathon shortlists and competitive AI/ML challenges."
        />

        <div className="achievement-rows" role="list">
          {achievements.map((item) => (
            <article key={item.id} className="achievement-row" role="listitem">
              <div className="achievement-row-left">
                <span className="achievement-num">{item.index}</span>
                <span className="achievement-badge">{item.status}</span>
              </div>

              <div className="achievement-row-main">
                <h3 className="achievement-display">{item.title}</h3>
                <p className="achievement-sub">{item.description}</p>
              </div>

              <span className="achievement-symbol" aria-hidden="true">
                ✦
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
