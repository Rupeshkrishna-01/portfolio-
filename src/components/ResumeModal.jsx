import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CONTACT, EDUCATION, LANGUAGES, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="R. Madesh Acharya Resume"
      onClick={onClose}
    >
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal__toolbar">
          <span className="mono-kicker">RESUME · R. MADESH ACHARYA</span>
          <div className="resume-modal__actions">
            <button
              type="button"
              className="btn-tactile-dark"
              style={{ padding: '8px 16px', fontSize: 12.5 }}
              onClick={() => window.print()}
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close resume"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <article className="resume-sheet">
          <header className="resume-sheet__header">
            <h1>{CONTACT.name}</h1>
            <p className="resume-sheet__contacts">
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/rmadeshacharya
              </a>
              <span>·</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span>·</span>
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              <span>·</span>
              <span>{CONTACT.location}</span>
            </p>
          </header>

          <section className="resume-sheet__section">
            <h2>Summary</h2>
            <p>
              BCA student focused on data analytics, with hands-on projects using Python,
              SQL, and common data analysis libraries. Experienced through coursework and
              independent projects in cleaning datasets, exploring patterns, and
              presenting findings with clear visualizations. Seeking a data analyst or
              data science internship to contribute analytical skills and continue
              learning with real-world data.
            </p>
          </section>

          <section className="resume-sheet__section">
            <h2>Projects</h2>
            {PROJECTS.map((project) => (
              <div key={project.id} className="resume-sheet__item">
                <div className="resume-sheet__item-head">
                  <strong>
                    {project.title} — {project.technologies.join(', ')}
                  </strong>
                  <span>
                    {project.links.map((l, idx) => (
                      <span key={l.href}>
                        {idx > 0 && ' | '}
                        <a href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label.includes('GitHub') ? 'GitHub' : 'Kaggle'}
                        </a>
                      </span>
                    ))}
                  </span>
                </div>
                <ul>
                  {project.highlights?.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-sheet__section">
            <h2>Skills</h2>
            <div className="resume-sheet__skills">
              {SKILL_GROUPS.map((group) => (
                <div key={group.index} className="resume-sheet__skill-row">
                  <strong>{group.category}:</strong>
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-sheet__section">
            <h2>Training &amp; Certification</h2>
            <div className="resume-sheet__item-head">
              <strong>
                {EDUCATION.diploma.title} — {EDUCATION.diploma.institution}
              </strong>
              <span>{EDUCATION.diploma.period}</span>
            </div>
            <p>
              Duration: {EDUCATION.diploma.duration} | Overall: {EDUCATION.diploma.overall}{' '}
              | Python theory: {EDUCATION.diploma.theory}; practical:{' '}
              {EDUCATION.diploma.practical}. Course project: {EDUCATION.diploma.project}.
            </p>
          </section>

          <section className="resume-sheet__section">
            <h2>Education &amp; Languages</h2>
            <div className="resume-sheet__item-head">
              <strong>
                {EDUCATION.degree.title} — {EDUCATION.degree.institution}
              </strong>
              <span>{EDUCATION.degree.period}</span>
            </div>
            <p style={{ marginTop: 6 }}>
              <strong>Languages:</strong> {LANGUAGES.join(', ')}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
