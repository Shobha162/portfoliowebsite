import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Sparkles, CheckCircle2, Layers } from 'lucide-react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import { portfolioData } from '../data/portfolioData';

export default function HomePage({ onSelectProject }) {
  const featuredProjects = portfolioData.projects.slice(0, 4);

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero personal={portfolioData.personal} />

      {/* 2. Key Stats Strip */}
      <Stats stats={portfolioData.stats} />

      {/* 3. Featured Work Teaser */}
      <section className="section" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge">Featured Work</span>
            <h2 className="section-title">
              Engineered for <span>Impact &amp; Scale</span>
            </h2>
            <p className="section-subtitle">
              A curated look at key client portals, production apps, and enterprise platforms.
            </p>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="project-card glow-card">
                <div className="project-thumb">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project-featured-badge">{project.category}</span>
                </div>
                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">
                    {project.subtitle || project.description}
                  </p>
                  <div className="project-tags">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions" style={{ marginTop: '16px' }}>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%' }}
                    >
                      <span>Deep Dive Details</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/projects" className="btn btn-primary btn-interactive" style={{ padding: '14px 32px' }}>
              <span>View All 10 Projects &amp; Live Demos</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Core Tech Stack Teaser */}
      <section className="section" style={{ background: 'var(--bg-secondary)', padding: '60px 0' }}>
        <div className="container">
          <div className="section-header">
            <span className="badge">Core Capabilities</span>
            <h2 className="section-title">
              Full Stack <span>Engineering Toolkit</span>
            </h2>
            <p className="section-subtitle">
              Specialized in high-performance React frontends and scalable Node.js/Express backends.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            marginBottom: '40px'
          }}>
            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>⚡</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Frontend Mastery</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                React 19, Redux Toolkit, Tailwind CSS, Responsive Web Design, Single Page Applications, and Micro-interactions.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>🛡️</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Backend &amp; APIs</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                Node.js, Express.js, 40+ RESTful API endpoints, JWT Authentication, PDF/Excel generation engines, and WebSockets.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>💾</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Database &amp; Data</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                MongoDB, Mongoose schemas, PostgreSQL, Complex aggregation pipelines, and high-volume billing portals.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>🚀</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Mobile &amp; Cloud</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                React Native (2 published Google Play Android apps), Vite, Cloudflare Pages, CI/CD workflows, and Git.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/skills" className="btn btn-secondary" style={{ padding: '12px 28px' }}>
              <span>Explore Complete Skills &amp; Proficiencies</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Quick Call-To-Action Banner */}
      <section className="section" style={{ padding: '70px 0' }}>
        <div className="container">
          <div className="glow-card" style={{
            padding: '48px 32px',
            textAlign: 'center',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-hover)',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(139, 92, 246, 0.08) 100%)'
          }}>
            <h2 style={{ fontSize: '2.1rem', marginBottom: '16px' }}>
              Looking for a Dedicated <span className="gradient-text">Full Stack Developer</span>?
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto 32px auto', fontSize: '1.05rem' }}>
              Available for full-time engineering positions and high-impact software consulting. Let's build something exceptional together.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary" style={{ padding: '14px 32px' }}>
                <span>Start a Conversation</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary" style={{ padding: '14px 28px' }}>
                <span>Read About My Journey</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
