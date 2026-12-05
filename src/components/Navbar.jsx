import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        aria-label="Primary Navigation"
      >
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__monogram" aria-hidden="true">
            RM
          </span>
          <span>R. Madesh Acharya</span>
        </a>

        <ul className="navbar__links">
          {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className={`navbar__cta ${activeSection === 'contact' ? 'is-active' : ''}`}
        >
          Contact
        </a>

        <button
          type="button"
          className="navbar__mobile-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="navbar__mobile-drawer" role="menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              role="menuitem"
              className={`navbar__mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={handleLinkClick}
            >
              <span>{item.label}</span>
              {activeSection === item.id && (
                <span className="navbar__mobile-dot" aria-hidden="true" />
              )}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
