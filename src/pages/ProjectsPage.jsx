import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ExternalLink } from 'lucide-react';
import Projects from '../components/Projects';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsPage({ onSelectProject }) {
  return (
    <div className="projects-page">
      {/* Complete Filterable Projects Component */}
      <Projects
        projects={portfolioData.projects}
        categories={portfolioData.projectCategories}
        onSelectProject={onSelectProject}
      />

      {/* Bottom CTA */}
      <section className="section" style={{ paddingTop: '0px', paddingBottom: '70px' }}>
        <div className="container">
          <div className="glow-card" style={{
            padding: '40px 32px',
            textAlign: 'center',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-hover)',
            background: 'var(--bg-card)'
          }}>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>
              Want to see the source code or discuss an architectural solution?
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto 24px auto', fontSize: '0.98rem' }}>
              I am available to walk through codebases, API integrations, and system architectures in detail during technical discussions.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">
                <span>Contact Shobha</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/experience" className="btn btn-secondary">
                <span>View Career Experience</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
