import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';

function ProjectVisual({ id }) {
  if (id === 'netflix') {
    return (
      <div className="project-visual pv-frame-light" data-cursor="view">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <span className="mono-kicker">CATALOG TREND DIAGRAM · MOVIES VS TV SHOWS</span>
          <span className="mono-kicker" style={{ color: 'var(--color-accent)' }}>
            KAGGLE NOTEBOOK
          </span>
        </div>

        <svg
          viewBox="0 0 520 205"
          width="100%"
          style={{ height: 'auto' }}
          role="img"
          aria-label="Conceptual illustration of Netflix catalog yearly trend and missing value audit"
        >
          {/* Subtle grid */}
          <line x1="24" y1="168" x2="496" y2="168" stroke="#e2e2df" strokeWidth="1" />
          <line x1="24" y1="120" x2="496" y2="120" stroke="#efefef" strokeDasharray="4 4" />
          <line x1="24" y1="72" x2="496" y2="72" stroke="#efefef" strokeDasharray="4 4" />
          <line x1="24" y1="24" x2="496" y2="24" stroke="#efefef" strokeDasharray="4 4" />

          {/* Movies trend area */}
          <path
            d="M 28 162 C 110 158, 175 140, 240 105 C 305 70, 360 32, 415 36 C 450 38, 475 56, 492 64 L 492 168 L 28 168 Z"
            fill="rgba(26, 26, 26, 0.06)"
          />
          <path
            d="M 28 162 C 110 158, 175 140, 240 105 C 305 70, 360 32, 415 36 C 450 38, 475 56, 492 64"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2.5"
          />

          {/* TV Shows trend line */}
          <path
            d="M 28 165 C 120 163, 195 154, 265 135 C 335 116, 390 82, 492 78"
            fill="none"
            stroke="#f6b78b"
            strokeWidth="2.5"
          />

          {/* Legend */}
          <circle cx="34" cy="22" r="4" fill="#1a1a1a" />
          <text x="44" y="26" fontSize="11" fill="#1a1a1a" fontFamily="Space Mono, monospace">
            Movies
          </text>
          <circle cx="112" cy="22" r="4" fill="#f6b78b" />
          <text x="122" y="26" fontSize="11" fill="#6b6b6b" fontFamily="Space Mono, monospace">
            TV Shows
          </text>

          {/* X-axis conceptual ticks */}
          {['Release Year', 'Null Handling', 'Genre Split', 'Annual Growth'].map((lbl, i) => (
            <text
              key={lbl}
              x={36 + i * 124}
              y="190"
              fontSize="10"
              fill="#6b6b6b"
              fontFamily="Space Mono, monospace"
            >
              {lbl}
            </text>
          ))}
        </svg>

        <div className="pv-caption">
          <span>Conceptual workflow visual · Pandas &amp; NumPy</span>
          <span>netflix_titles.csv</span>
        </div>
      </div>
    );
  }

  if (id === 'credit-card') {
    return (
      <div className="project-visual pv-frame-editorial" data-cursor="view">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <span className="mono-kicker">MULTI-PANEL EDA · COHORT DISTRIBUTIONS</span>
          <span className="mono-kicker">SEABORN · MATPLOTLIB</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 14,
          }}
        >
          {/* Left mini plot: Income Type & Gender Comparison */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 12,
              padding: 16,
              border: '1px solid rgba(0,0,0,0.07)',
            }}
          >
            <div className="mono-kicker" style={{ marginBottom: 12 }}>
              Income Type × Gender
            </div>
            <svg viewBox="0 0 180 110" width="100%" style={{ height: 'auto' }} aria-hidden="true">
              <line x1="10" y1="96" x2="170" y2="96" stroke="#e5e5e5" />
              {[
                { x: 18, a: 68, b: 54 },
                { x: 58, a: 82, b: 64 },
                { x: 98, a: 46, b: 40 },
                { x: 138, a: 34, b: 26 },
              ].map((g, idx) => (
                <g key={idx}>
                  <rect x={g.x} y={96 - g.a} width="12" height={g.a} rx="3" fill="#1a1a1a" />
                  <rect x={g.x + 14} y={96 - g.b} width="12" height={g.b} rx="3" fill="#f6b78b" />
                </g>
              ))}
            </svg>
          </div>

          {/* Right mini plot: Age Group & Employment Curve */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: 12,
              padding: 16,
              border: '1px solid rgba(0,0,0,0.07)',
            }}
          >
            <div className="mono-kicker" style={{ marginBottom: 12 }}>
              Age &amp; Employment Band
            </div>
            <svg viewBox="0 0 180 110" width="100%" style={{ height: 'auto' }} aria-hidden="true">
              <line x1="10" y1="96" x2="170" y2="96" stroke="#e5e5e5" />
              <path
                d="M 14 86 Q 55 32, 95 44 T 166 78"
                fill="none"
                stroke="#1a1a1a"
                strokeWidth="2.2"
              />
              {[
                [32, 64],
                [54, 48],
                [76, 40],
                [98, 46],
                [122, 58],
                [146, 70],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#f2330d" opacity="0.82" />
              ))}
            </svg>
          </div>
        </div>

        <div className="pv-caption">
          <span>Conceptual EDA diagram · Income, age &amp; employment patterns</span>
          <span>Python Plots</span>
        </div>
      </div>
    );
  }

  // World Layoffs SQL Pipeline
  return (
    <div className="project-visual pv-frame-dark" data-cursor="view">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <span className="mono-kicker" style={{ color: '#f6b78b' }}>
          MYSQL DATA CLEANING &amp; EDA PIPELINE
        </span>
        <span className="mono-kicker" style={{ color: '#a1a1aa' }}>
          layoffs.sql
        </span>
      </div>

      <pre
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          lineHeight: 1.75,
          color: '#e4e4e7',
          overflowX: 'auto',
          margin: 0,
        }}
      >
        <code>
          <span style={{ color: '#71717a' }}>-- 1. Deduplicate via ROW_NUMBER()</span>
          {'\n'}
          <span style={{ color: '#f6b78b' }}>WITH</span> Rolling_Total{' '}
          <span style={{ color: '#f6b78b' }}>AS</span> ({'\n'}
          {'  '}<span style={{ color: '#f6b78b' }}>SELECT</span> SUBSTRING(`date`, 1, 7){' '}
          <span style={{ color: '#f6b78b' }}>AS</span> `MONTH`,{'\n'}
          {'         '}SUM(total_laid_off) <span style={{ color: '#f6b78b' }}>AS</span> total_off{'\n'}
          {'  '}<span style={{ color: '#f6b78b' }}>FROM</span> layoffs_staging2{'\n'}
          {'  '}<span style={{ color: '#f6b78b' }}>WHERE</span> SUBSTRING(`date`, 1, 7){' '}
          <span style={{ color: '#f6b78b' }}>IS NOT NULL</span>
          {'\n'}
          {'  '}<span style={{ color: '#f6b78b' }}>GROUP BY</span> `MONTH`{'\n'}
          ){'\n'}
          <span style={{ color: '#f6b78b' }}>SELECT</span> `MONTH`, total_off,{'\n'}
          {'       '}SUM(total_off) <span style={{ color: '#f6b78b' }}>OVER</span>(ORDER BY `MONTH`)
          {'\n'}
          <span style={{ color: '#f6b78b' }}>FROM</span> Rolling_Total;
        </code>
      </pre>

      <div className="pv-caption">
        <span>Staging · Standardization · CTEs · Window Functions</span>
        <span>MySQL</span>
      </div>
    </div>
  );
}

export default function ProjectItem({ project }) {
  const [expanded, setExpanded] = useState(false);

  const layoutClass =
    project.layout === 'feature'
      ? 'project-item--feature'
      : project.layout === 'offset'
      ? 'project-item--offset'
      : 'project-item--reversed';

  const visualNode = <ProjectVisual id={project.id} />;

  const detailsNode = (
    <div className="project-details">
      <div className="project-number" aria-hidden="true">
        {project.number}
      </div>
      <span className="mono-kicker">{project.subtitle}</span>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <ul className="project-tags" aria-label="Technologies used">
        {project.technologies.map((tech) => (
          <li key={tech} className="project-tag">
            {tech}
          </li>
        ))}
      </ul>

      {project.highlights && (
        <div className="project-breakdown">
          <button
            type="button"
            className="project-breakdown__toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? 'HIDE WORKFLOW' : 'ANALYSIS WORKFLOW'}</span>
            {expanded ? <Minus size={13} /> : <Plus size={13} />}
          </button>

          {expanded && (
            <ul className="project-breakdown__list">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="project-actions">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={link.variant === 'dark' ? 'btn-tactile-dark' : 'btn-tactile-light'}
          >
            <span>{link.label}</span>
            <ArrowUpRight size={15} className="btn-icon-arrow" />
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <article className={`project-item ${layoutClass} reveal`}>
      {project.layout === 'offset' ? (
        <>
          {detailsNode}
          {visualNode}
        </>
      ) : (
        <>
          {visualNode}
          {detailsNode}
        </>
      )}
    </article>
  );
}
