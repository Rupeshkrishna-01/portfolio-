import { useState } from 'react';
import { APPROACH_STEPS } from '../data/portfolioData';

export default function About() {
  const [activeId, setActiveId] = useState(APPROACH_STEPS[0].id);
  const activeStep =
    APPROACH_STEPS.find((step) => step.id === activeId) || APPROACH_STEPS[0];

  return (
    <section id="about" className="section-divider section-pad">
      <div className="about-grid">
        <div className="reveal">
          <span className="mono-kicker">ABOUT &amp; METHODOLOGY</span>
          <h2 className="about__heading" style={{ marginTop: 14 }}>
            A LITTLE ABOUT
            <br />
            <span className="about__heading-italic">my approach.</span>
          </h2>

          <div className="about__steps" role="tablist" aria-label="Analytical approach steps">
            {APPROACH_STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={activeId === step.id}
                className={`about__step ${activeId === step.id ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveId(step.id)}
                onClick={() => setActiveId(step.id)}
              >
                <span className="about__step-title">
                  {step.num}. {step.title}
                </span>
                <span className="about__step-meta">{step.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="reveal reveal-delay-1" style={{ paddingTop: 18 }}>
          <p className="about__narrative">
            I am a <strong>Bachelor of Computer Applications (BCA)</strong> student at{' '}
            <strong>Canara College, Mangalore</strong> (2024–2027), building a focused
            foundation in <strong>data analytics</strong>.
          </p>

          <p className="about__narrative">
            I enjoy working directly with raw datasets—identifying inconsistencies,
            removing duplicates, handling missing values, and writing structured{' '}
            <strong>Python</strong> and <strong>SQL</strong> queries to uncover patterns
            that are easy to understand.
          </p>

          <p className="about__narrative">
            Through exploratory data analysis and clean visualizations, my goal is to
            present findings clearly and document every step in reproducible notebooks
            and repositories.
          </p>

          <div className="about__focus-card" role="tabpanel">
            <div className="about__focus-label">
              {activeStep.num} · {activeStep.title} ({activeStep.tag})
            </div>
            <p className="about__focus-copy">{activeStep.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
