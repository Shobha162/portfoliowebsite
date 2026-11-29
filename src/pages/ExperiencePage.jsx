import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Timeline from '../components/Timeline';
import { portfolioData } from '../data/portfolioData';

export default function ExperiencePage() {
  return (
    <div className="experience-page">
      {/* Full Timeline Component */}
      <Timeline
        timeline={portfolioData.timeline}
        categories={portfolioData.timelineCategories}
      />

      {/* Bottom CTA */}
      <section className="section" style={{ paddingTop: '0px', paddingBottom: '70px' }}>
        <div className="container">
          <div className="glow-card" style={{
            padding: '36px 32px',
            textAlign: 'center',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-card)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
              Ready to add a driven Full Stack Developer to your engineering team?
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto 24px auto', fontSize: '0.96rem' }}>
              I am actively interviewing for Full Stack Developer roles in Delhi NCR, Noida, Gurugram, or Remote.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary">
                <span>Get In Touch Today</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                <span>Review Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
