import { LANGUAGES } from '../data/portfolioData';

export default function Languages() {
  return (
    <section
      id="languages"
      className="section-divider section-pad"
      style={{ paddingTop: 52, paddingBottom: 52 }}
      aria-label="Languages spoken"
    >
      <div className="languages-row reveal">
        <div>
          <span className="mono-kicker">LANGUAGES</span>
        </div>

        <ul className="languages-list">
          {LANGUAGES.map((lang, index) => (
            <li key={lang} className="language-item">
              <span className="language-item__idx">0{index + 1}</span>
              <span className="language-item__name">{lang}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
