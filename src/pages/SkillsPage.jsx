import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Database, Server, Smartphone, Layout, GitBranch } from 'lucide-react';
import Skills from '../components/Skills';
import { portfolioData } from '../data/portfolioData';

export default function SkillsPage() {
  return (
    <div className="skills-page">
      {/* Interactive Filterable Skills Matrix */}
      <Skills
        skills={portfolioData.skills}
        categories={portfolioData.skillCategories}
      />

      {/* Engineering Competencies Overview */}
      <section className="section" style={{ paddingTop: '0px', paddingBottom: '70px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="badge">Engineering Standards</span>
            <h2 className="section-title">
              How I Build <span>Modern Software</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}>
            <div className="glow-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Layout size={22} color="var(--accent-primary)" />
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Modern React Architecture</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                React 19, functional components, hooks, reusable UI patterns, Redux Toolkit for state predictability, and Lighthouse performance optimization.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Server size={22} color="var(--accent-secondary)" />
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>RESTful APIs &amp; Microservices</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                Node.js &amp; Express.js backends with rate limiting, error handling middleware, JWT authentication, and automated PDF invoice generation.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Database size={22} color="var(--accent-cyan)" />
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Data Modeling &amp; Persistence</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                MongoDB schemas with indexing, aggregation pipelines for reporting, PostgreSQL relational structures, and client-side offline storage.
              </p>
            </div>

            <div className="glow-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <GitBranch size={22} color="var(--accent-emerald)" />
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Deployment &amp; Tooling</h4>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                Vite build tools, Git branch workflows, Cloudflare Pages hosting, Razorpay payment gateway integration, and Google Play Store releases.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-primary">
              <span>See Skills in Action (Projects)</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/experience" className="btn btn-secondary">
              <span>View Career Journey</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
