import { PROJECTS } from '../data/portfolioData';
import ProjectItem from './ProjectItem';

export default function ProjectSection() {
  return (
    <section id="projects" className="section-divider section-pad">
      <div className="projects-header reveal">
        <div>
          <span className="mono-kicker">SELECTED PROJECTS · 01 — 03</span>
          <h2 className="projects-header__title">Exploratory Work &amp; Analysis</h2>
        </div>
        <p className="projects-header__note">
          Each project links directly to the published Kaggle notebook or GitHub repository.
        </p>
      </div>

      <div className="projects-stack">
        {PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
