import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Briefcase, Award, Sparkles } from 'lucide-react';
import About from '../components/About';
import { portfolioData } from '../data/portfolioData';

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Main About Component */}
      <About about={portfolioData.about} personal={portfolioData.personal} />

      {/* Extra Deep Dive & Core Strengths */}
      <section className="section" style={{ paddingTop: '0px', paddingBottom: '70px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="badge">Background &amp; Philosophy</span>
            <h2 className="section-title">
              What Sets My <span>Engineering Apart</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}>
            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  color: 'var(--accent-primary)'
                }}>
                  <GraduationCap size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Mathematical Foundation</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: '1.65' }}>
                Holding a <strong>B.Sc in Mathematics (PCM) from Kumaun University</strong>, I approach software engineering with strong analytical rigor, algorithmic reasoning, and problem-decomposition skills.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: 'var(--accent-emerald)'
                }}>
                  <Briefcase size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Production-First Mindset</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: '1.65' }}>
                At <strong>Koncept Software Solutions</strong>, I architect real-world client platforms serving thousands of daily regulatory transactions, ensuring high uptime, fast load times, and bulletproof security.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '28px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: 'var(--accent-amber)'
                }}>
                  <Award size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Full Lifecycle Ownership</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: '1.65' }}>
                From UI prototyping and component design to REST API development, database schema modeling, and production deployment on Cloudflare Pages, I own the entire engineering lifecycle.
              </p>
            </div>
          </div>

          {/* Navigation CTA */}
          <div style={{ textAlign: 'center', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/skills" className="btn btn-primary">
              <span>View Technical Skills</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/projects" className="btn btn-secondary">
              <span>Explore My 10 Live Projects</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
