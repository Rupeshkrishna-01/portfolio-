import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  const { degree, diploma } = EDUCATION;

  return (
    <section id="education" className="section-divider section-pad">
      <div className="reveal">
        <span className="mono-kicker">EDUCATION &amp; TRAINING</span>
        <h2 className="projects-header__title" style={{ marginTop: 10 }}>
          Academic Background &amp; Certification
        </h2>
      </div>

      <div className="education-grid">
        {/* BCA Degree Card */}
        <article className="edu-card reveal">
          <div>
            <span className="edu-card__period">{degree.period}</span>
            <h3 className="edu-card__degree">{degree.title}</h3>
            <p className="edu-card__school">{degree.institution}</p>
          </div>
          <p
            style={{
              fontSize: 14.5,
              lineHeight: 1.65,
              color: 'var(--color-text-muted)',
              paddingTop: 18,
              borderTop: '1px solid var(--border-rail)',
            }}
          >
            {degree.focus}
          </p>
        </article>

        {/* Diploma in Python Card */}
        <article className="edu-card edu-card--dark reveal reveal-delay-1">
          <div>
            <span className="edu-card__period">{diploma.period}</span>
            <h3 className="edu-card__degree">{diploma.title}</h3>
            <p className="edu-card__school">{diploma.institution}</p>
          </div>

          <div className="edu-metrics">
            <div>
              <div className="edu-metric__val">{diploma.overall}</div>
              <div className="edu-metric__lbl">Overall Score</div>
            </div>
            <div>
              <div className="edu-metric__val">{diploma.theory}</div>
              <div className="edu-metric__lbl">Theory</div>
            </div>
            <div>
              <div className="edu-metric__val">{diploma.practical}</div>
              <div className="edu-metric__lbl">Practical</div>
            </div>
          </div>

          <div className="edu-meta-list">
            <span className="edu-meta-chip">Duration: {diploma.duration}</span>
            <span className="edu-meta-chip">Project: {diploma.project}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
