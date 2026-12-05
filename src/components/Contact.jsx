import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { CONTACT } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <section id="contact" className="contact-block">
      <div className="reveal">
        <span className="mono-kicker" style={{ color: '#a1a1aa' }}>
          GET IN TOUCH · {CONTACT.location.toUpperCase()}
        </span>
        <h2 className="contact__heading">
          HAVE A PROJECT
          <br />
          <span className="contact__heading-muted">OR OPPORTUNITY?</span>
        </h2>
        <p className="contact__subtext">
          Interested in connecting, discussing data or exploring opportunities? Feel
          free to reach out.
        </p>
      </div>

      <div className="contact__strip reveal reveal-delay-1">
        <div>
          <div className="contact__channel-label">Email</div>
          <div className="contact__email-row">
            <a
              href={`mailto:${CONTACT.email}`}
              className="contact__channel-link"
            >
              <Mail size={18} />
              <span>{CONTACT.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="copy-email-btn"
              aria-label="Copy email address"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div>
          <div className="contact__channel-label">Phone</div>
          <a href={CONTACT.phoneHref} className="contact__channel-link">
            <Phone size={18} />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
        </div>

        <div>
          <div className="contact__channel-label">LinkedIn</div>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__channel-link"
          >
            <span>linkedin.com/in/rmadeshacharya</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
