import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, personal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/', end: true },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Projects', path: '/projects' },
    { label: 'Journey', path: '/experience' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="nav-logo" aria-label="Home" onClick={() => setMobileOpen(false)}>
            <div className="logo-badge">&lt;/&gt;</div>
            <span className="logo-text">{personal.name.split(' ')[0]}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-menu" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                end={link.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions: Theme Toggle + Contact CTA + Mobile Menu */}
          <div className="nav-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
              title="Toggle Dark/Light Mode"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/contact" className="btn btn-primary btn-sm">
              <span>Let's Talk</span>
            </Link>

            <button
              className={`hamburger-btn ${mobileOpen ? 'is-active' : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Navigation Drawer"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <aside className={`mobile-nav-drawer ${mobileOpen ? 'is-open' : ''}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            end={link.end}
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
        <Link
          to="/contact"
          className="btn btn-primary"
          style={{ marginTop: '16px' }}
          onClick={() => setMobileOpen(false)}
        >
          <span>Get in Touch</span>
        </Link>
      </aside>
    </>
  );
}
