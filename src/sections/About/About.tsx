import { personalInfo } from '@/data/personal';
import './About.css';

export function About() {
  const { education } = personalInfo;

  return (
    <section id="about" className="section about-editorial">
      <div className="container relative">
        <span className="about-watermark" aria-hidden="true">
          01
        </span>

        <div className="about-top-grid">
          <div className="section-heading mb-0">
            <span className="section-eyebrow">01 / Profile</span>
            <h2 className="about-headline">
              AI-ML
              <span className="about-headline-indent gradient-text">Intern</span>
            </h2>
          </div>

          <div className="about-copy-column">
            <p className="about-lead">{personalInfo.aboutParagraphs[0]}</p>
            <p className="about-body">{personalInfo.aboutParagraphs[1]}</p>
            <p className="about-body">{personalInfo.aboutParagraphs[2]}</p>

            <div className="about-discipline-line" aria-label="Areas of focus">
              {personalInfo.focusAreas.map((area) => (
                <span key={area} className="about-discipline-item">
                  {area}
                </span>
              ))}
            </div>

            <div className="about-research-note" aria-label="Current research">
              <span className="about-ledger-key">Research</span>
              <span className="about-research-text">{personalInfo.research}</span>
            </div>

            <div className="about-strengths-line" aria-label="Core strengths">
              <span className="about-ledger-key">Core Strengths</span>
              <div className="about-strengths-list">
                {personalInfo.coreStrengths.map((strength) => (
                  <span key={strength} className="about-strength-item">
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="about-education-ledger" aria-label="Education background">
          <div className="about-ledger-header">
            <span className="about-ledger-eyebrow">Academic Foundation</span>
            <span className="about-ledger-period">{education.duration}</span>
          </div>

          <div className="about-ledger-row">
            <span className="about-ledger-key">Degree</span>
            <span className="about-ledger-value about-ledger-primary">{education.degree}</span>
          </div>
          <div className="about-ledger-row">
            <span className="about-ledger-key">Institution</span>
            <span className="about-ledger-value">{education.institution}</span>
          </div>
          <div className="about-ledger-row">
            <span className="about-ledger-key">Location</span>
            <span className="about-ledger-value">{education.location}</span>
          </div>
          <div className="about-ledger-row">
            <span className="about-ledger-key">CGPA</span>
            <span className="about-ledger-value about-ledger-score">{education.cgpa}</span>
          </div>

          {personalInfo.secondaryEducation.map((item) => (
            <div key={item.level} className="about-ledger-row">
              <span className="about-ledger-key">{item.level}</span>
              <span className="about-ledger-value about-ledger-secondary">
                <span>
                  {item.board} &middot; {item.location}
                </span>
                <span className="about-ledger-meta">{item.detail}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
