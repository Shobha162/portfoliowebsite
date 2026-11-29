import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Zap, Rocket } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ personal }) {
  const roles = personal.roles || ['Full Stack Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          {/* Availability Status Badge */}
          <div className="status-badge">
            <div className="status-dot-container">
              <span className="status-ping"></span>
              <span className="status-dot"></span>
            </div>
            <span>Available for Full-Time Roles &amp; Projects</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{personal.name}</span> 👋<br />
            {personal.title}
          </h1>

          {/* Dynamic Typewriter Role */}
          <div className="typewriter-container">
            <span className="typewriter-prefix">Specialized in</span>
            <span className="typewriter-text">{displayText}</span>
            <span className="typewriter-cursor"></span>
          </div>

          <p className="hero-description">{personal.subtitle}</p>

          {/* Action CTAs */}
          <div className="hero-cta-group">
            <Link to="/projects" className="btn btn-primary btn-interactive">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-interactive">
              <span>Get In Touch</span>
            </Link>
          </div>

          {/* Social Handles */}
          <div className="hero-social-links">
            <span className="hero-social-label">Connect:</span>
            <a
              href={personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={personal.socialLinks.email}
              className="social-icon-btn"
              aria-label="Email Me"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Hero Visual: High-Tech Developer Showcase Card (Replaced Raw Code Box) */}
        <div className="hero-visual">
          {/* Floating Pill Badge 1 */}
          <div className="floating-chip chip-1 float-element">
            <div className="chip-icon">
              <Zap size={14} />
            </div>
            <span>2+ Yrs Production Exp</span>
          </div>

          <div className="hero-profile-card glow-card">
            <div className="profile-card-header">
              <div className="profile-status-pill">
                <span className="profile-status-dot"></span>
                <span>Full Stack Developer</span>
              </div>
              <span className="profile-company-badge">Koncept Software Solutions</span>
            </div>

            <div className="profile-card-body">
              <div className="profile-card-avatar-row">
                <div className="profile-card-avatar-wrapper">
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="profile-card-avatar"
                    onError={(e) => {
                      e.target.src = personal.fallbackAvatarUrl || '/assets/images/profile-placeholder.svg';
                    }}
                  />
                  <span className="profile-verified-badge">✓</span>
                </div>
                <div className="profile-card-info">
                  <h3 className="profile-card-name">{personal.name}</h3>
                  <p className="profile-card-role">Full Stack Engineer</p>
                  <span className="profile-card-loc">📍 Delhi NCR / India (Open to Remote)</span>
                </div>
              </div>

              {/* Quick Performance Metrics */}
              <div className="profile-metrics-row">
                <div className="profile-metric-box">
                  <span className="profile-metric-num">2+ Yrs</span>
                  <span className="profile-metric-label">Production</span>
                </div>
                <div className="profile-metric-box">
                  <span className="profile-metric-num">10+</span>
                  <span className="profile-metric-label">Live Projects</span>
                </div>
                <div className="profile-metric-box">
                  <span className="profile-metric-num">40+</span>
                  <span className="profile-metric-label">REST APIs</span>
                </div>
              </div>

              {/* Core Stack Badges */}
              <div className="profile-tech-chips">
                <span className="tech-chip-item">React 19</span>
                <span className="tech-chip-item">Redux Toolkit</span>
                <span className="tech-chip-item">Node.js</span>
                <span className="tech-chip-item">MongoDB</span>
                <span className="tech-chip-item">Tailwind CSS</span>
                <span className="tech-chip-item">RESTful APIs</span>
              </div>

              {/* Production Live Product Highlights */}
              <div className="profile-feature-list">
                <div className="profile-feature-item">
                  <span className="profile-check-icon">✓</span>
                  <span>2 Published Google Play Apps (Legal Papers &amp; Drivora)</span>
                </div>
                <div className="profile-feature-item">
                  <span className="profile-check-icon">✓</span>
                  <span>Enterprise Compliance Portal (40+ APIs)</span>
                </div>
                <div className="profile-feature-item">
                  <span className="profile-check-icon">✓</span>
                  <span>High-Volume Invoicing &amp; CRM Platforms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Pill Badge 2 */}
          <div className="floating-chip chip-2 float-element-reverse">
            <div className="chip-icon">
              <Rocket size={14} />
            </div>
            <span>10+ Live Projects &amp; Apps</span>
          </div>
        </div>
      </div>
    </section>
  );
}
