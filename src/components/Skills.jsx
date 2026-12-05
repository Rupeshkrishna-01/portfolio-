import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section-divider section-pad">
      <div className="skills-header reveal">
        <div>
          <span className="mono-kicker">SKILLS &amp; TOOLKIT</span>
          <h2 className="skills-header__title" style={{ marginTop: 10 }}>
            Languages, Libraries &amp; Fundamentals
          </h2>
        </div>
        <span className="mono-kicker">PYTHON · SQL · EDA · VISUALIZATION</span>
      </div>

      <div className="skills-matrix reveal reveal-delay-1">
        {SKILL_GROUPS.map((group) => (
          <div key={group.index} className="skills-group">
            <div className="skills-group__head">
              <h3 className="skills-group__title">{group.category}</h3>
              <span className="skills-group__idx">{group.index}</span>
            </div>
            <ul className="skills-list">
              {group.items.map((item) => (
                <li key={item} className="skill-pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
