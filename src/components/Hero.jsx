import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';

const SPECIMENS = [
  {
    id: 'pandas',
    label: '01. Python',
    coord: 'df.dropna() · groupby()',
    footerLeft: 'pandas / numpy',
    footerRight: 'Data Cleaning & EDA',
  },
  {
    id: 'sql',
    label: '02. SQL',
    coord: 'WITH cte AS (...)',
    footerLeft: 'mysql / window_fn',
    footerRight: 'Structured Querying',
  },
  {
    id: 'visual',
    label: '03. Plots',
    coord: 'sns.histplot() · plt',
    footerLeft: 'matplotlib / seaborn',
    footerRight: 'Distribution Analysis',
  },
];

export default function Hero({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState('pandas');
  const current = SPECIMENS.find((s) => s.id === activeTab) || SPECIMENS[0];

  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <div className="hero__meta-row hero-enter hero-enter-1">
          <span className="hero__kicker">DATA ANALYST PORTFOLIO</span>
          <span className="hero__status-pill">
            <span className="hero__status-dot" aria-hidden="true" />
            BCA 2024–2027 · {CONTACT.location}
          </span>
        </div>

        <h1 className="hero__heading hero-enter hero-enter-2">
          <span className="hero__heading-muted">Turning Data Into</span>
          <span className="hero__heading-serif">Meaningful</span> Insights.
        </h1>

        <p className="hero__subtext hero-enter hero-enter-3">
          I&apos;m <strong>Madesh</strong>, a BCA student exploring data through{' '}
          <strong>Python, SQL and visualization</strong>. I enjoy cleaning datasets,
          finding patterns and turning raw information into clear insights.
        </p>

        <div className="hero__actions hero-enter hero-enter-4">
          <a href="#projects" className="btn-tactile-dark">
            <span>View Projects</span>
            <ArrowDownRight size={16} className="btn-icon-arrow" />
          </a>

          <a href="#contact" className="btn-tactile-light">
            <span>Contact Me</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="text-link-external"
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>

          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link-external"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} className="btn-icon-arrow" />
          </a>
        </div>
      </div>

      {/* Editorial Analytical Specimen */}
      <aside
        className="hero__specimen hero-enter hero-enter-3"
        aria-label="Interactive analytical workflow preview"
      >
        <div className="hero__specimen-header">
          <div className="hero__specimen-tabs" role="tablist" aria-label="Workflow focus">
            {SPECIMENS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`hero__specimen-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="hero__specimen-coord">{current.coord}</span>
        </div>

        <div className="hero__specimen-canvas" role="tabpanel">
          {activeTab === 'pandas' && (
            <>
              <div className="specimen-code">
                <div>
                  <span className="specimen-code__kw">import</span> pandas{' '}
                  <span className="specimen-code__kw">as</span> pd
                </div>
                <div>
                  <span className="specimen-code__kw">import</span> numpy{' '}
                  <span className="specimen-code__kw">as</span> np
                </div>
                <div className="specimen-code__muted">
                  # Inspect nulls, standardize types &amp; group trends
                </div>
                <div>
                  df[<span className="specimen-code__kw">&apos;date_added&apos;</span>] =
                  pd.to_datetime(df[<span className="specimen-code__kw">&apos;date_added&apos;</span>])
                </div>
                <div>
                  trends = df.groupby([<span className="specimen-code__kw">&apos;year&apos;</span>,{' '}
                  <span className="specimen-code__kw">&apos;type&apos;</span>]).size()
                </div>
              </div>

              <svg
                viewBox="0 0 360 92"
                width="100%"
                height="92"
                aria-hidden="true"
                style={{ marginTop: 18 }}
              >
                <line x1="0" y1="80" x2="360" y2="80" stroke="#e5e5e5" strokeWidth="1" />
                <line x1="0" y1="44" x2="360" y2="44" stroke="#f0f0f0" strokeDasharray="4 4" />
                <path
                  d="M 10 74 C 70 72, 110 56, 165 46 C 215 36, 260 18, 348 14"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="2.2"
                />
                <path
                  d="M 10 77 C 75 76, 130 68, 190 60 C 245 52, 290 40, 348 34"
                  fill="none"
                  stroke="#f6b78b"
                  strokeWidth="2.2"
                />
                <circle cx="348" cy="14" r="3.5" fill="#1a1a1a" />
                <circle cx="348" cy="34" r="3.5" fill="#f2330d" />
              </svg>
            </>
          )}

          {activeTab === 'sql' && (
            <>
              <div className="specimen-code">
                <div>
                  <span className="specimen-code__kw">WITH</span> duplicate_cte{' '}
                  <span className="specimen-code__kw">AS</span> (
                </div>
                <div>
                  &nbsp;&nbsp;<span className="specimen-code__kw">SELECT</span> *,{' '}
                  ROW_NUMBER() <span className="specimen-code__kw">OVER</span> (
                </div>
                <div>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="specimen-code__kw">PARTITION BY</span> company, industry, `date`
                </div>
                <div>
                  &nbsp;&nbsp;) <span className="specimen-code__kw">AS</span> row_num
                </div>
                <div>
                  &nbsp;&nbsp;<span className="specimen-code__kw">FROM</span> layoffs_staging
                </div>
                <div>)</div>
                <div>
                  <span className="specimen-code__kw">DELETE FROM</span> layoffs_staging2{' '}
                  <span className="specimen-code__kw">WHERE</span> row_num &gt; 1;
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 8,
                  marginTop: 18,
                }}
                aria-hidden="true"
              >
                {['01. Stage', '02. Dedupe', '03. Trim', '04. CTE'].map((step, i) => (
                  <div
                    key={step}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid #e5e5e5',
                      background: i === 3 ? '#1a1a1a' : '#fafafa',
                      color: i === 3 ? '#ffffff' : '#1a1a1a',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10.5,
                      textAlign: 'center',
                    }}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'visual' && (
            <>
              <div className="specimen-code">
                <div className="specimen-code__muted">
                  # Comparing distributions across cohorts
                </div>
                <div>
                  sns.barplot(data=df, x=<span className="specimen-code__kw">&apos;income_type&apos;</span>,
                  y=<span className="specimen-code__kw">&apos;avg_income&apos;</span>)
                </div>
                <div>
                  plt.title(<span className="specimen-code__kw">&apos;Income &amp; Employment Patterns&apos;</span>)
                </div>
              </div>

              <svg
                viewBox="0 0 360 112"
                width="100%"
                height="112"
                aria-hidden="true"
                style={{ marginTop: 14 }}
              >
                <line x1="12" y1="98" x2="348" y2="98" stroke="#e5e5e5" strokeWidth="1" />
                {[
                  { x: 24, h1: 58, h2: 42 },
                  { x: 90, h1: 76, h2: 60 },
                  { x: 156, h1: 44, h2: 52 },
                  { x: 222, h1: 68, h2: 48 },
                  { x: 288, h1: 36, h2: 28 },
                ].map((bar, idx) => (
                  <g key={idx}>
                    <rect
                      x={bar.x}
                      y={98 - bar.h1}
                      width="20"
                      height={bar.h1}
                      rx="4"
                      fill="#1a1a1a"
                    />
                    <rect
                      x={bar.x + 24}
                      y={98 - bar.h2}
                      width="20"
                      height={bar.h2}
                      rx="4"
                      fill="#f6b78b"
                    />
                  </g>
                ))}
              </svg>
            </>
          )}
        </div>

        <div className="hero__specimen-footer">
          <span>{current.footerLeft}</span>
          <span>{current.footerRight}</span>
        </div>
      </aside>
    </section>
  );
}
