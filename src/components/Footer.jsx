import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ personal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Journey', path: '/experience' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <Link to="/" className="nav-logo">
            <div className="logo-badge">&lt;/&gt;</div>
            <span className="logo-text">{personal.name.split(' ')[0]}</span>
          </Link>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hero-social-links">
            <a
              href={personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <button
              onClick={scrollToTop}
              className="back-to-top-btn"
              aria-label="Back to top"
              title="Scroll to Top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} {personal.name}. All rights reserved.</div>
          <div>Engineered with React 19, modern SPA routing &amp; responsive architecture.</div>
        </div>
      </div>
    </footer>
  );
}
