import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ personal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="nav-logo">
            <div className="logo-badge">&lt;/&gt;</div>
            <span className="logo-text">{personal.name.split(' ')[0]}</span>
          </a>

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
          <div>Engineered with React 19, modern UX &amp; responsive architecture.</div>
        </div>
      </div>
    </footer>
  );
}
