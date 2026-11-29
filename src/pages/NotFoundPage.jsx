import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="section" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="glow-card" style={{
          maxWidth: '560px',
          margin: '0 auto',
          padding: '50px 30px',
          borderRadius: 'var(--radius-lg)'
        }}>
          <span className="badge" style={{ marginBottom: '16px' }}>404 Error</span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, margin: '10px 0' }} className="gradient-text">
            404
          </h1>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '14px' }}>Page Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.98rem' }}>
            The page you are looking for doesn't exist or has moved. Let's get you back to the portfolio!
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              <Home size={18} />
              <span>Back to Home</span>
            </Link>
            <Link to="/projects" className="btn btn-secondary">
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
