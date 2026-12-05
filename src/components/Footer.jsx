import { ArrowUp, FileText } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="footer-meta">
        <span>
          © {new Date().getFullYear()} {CONTACT.name} · {CONTACT.location}
        </span>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={onOpenResume}
            className="footer-top-btn"
            aria-label="View or print resume"
          >
            <FileText size={13} />
            <span>RESUME</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>

      <div className="footer-wordmark-wrap" aria-hidden="true">
        <div className="footer-wordmark">MADESH ACHARYA</div>
      </div>
    </footer>
  );
}
