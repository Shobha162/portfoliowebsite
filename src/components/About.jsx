import React from 'react';
import { Layout, Zap, Shield, Sparkles } from 'lucide-react';

export default function About({ about, personal }) {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'layout': return <Layout size={18} />;
      case 'zap': return <Zap size={18} />;
      case 'shield': return <Shield size={18} />;
      case 'sparkles': return <Sparkles size={18} />;
      default: return <Sparkles size={18} />;
    }
  };

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="badge">{about.badge}</span>
          <h2 className="section-title">
            Bridging <span>Frontend &amp; Backend</span>
          </h2>
          <p className="section-subtitle">
            A developer who loves crafting seamless user interfaces backed by scalable and robust server architectures.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Avatar / Visual Card */}
          <div className="about-visual">
            <div className="avatar-wrapper">
              <img
                src={personal.avatarUrl}
                alt={`${personal.name} — Full Stack Developer`}
                className="avatar-img"
                onError={(e) => {
                  e.target.src = personal.fallbackAvatarUrl || '/assets/images/profile-placeholder.svg';
                }}
              />
              <div className="about-floating-experience">
                <div className="about-exp-icon">💻</div>
                <div>
                  <div className="about-exp-title">Full Stack Developer</div>
                  <div className="about-exp-sub">@ Koncept Software Solutions</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Copy */}
          <div className="about-content">
            <h3 className="about-content-heading">{about.intro}</h3>

            <div className="about-paragraphs">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Quick Info Grid */}
            <div className="info-grid">
              {about.infoGrid.map((item, idx) => (
                <div key={idx} className="info-item">
                  <span className="info-label">{item.label}</span>
                  <span className="info-value">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Core Values Grid */}
            <div className="core-values-grid">
              {about.coreValues.map((val, idx) => (
                <div key={idx} className="value-card">
                  <div className="value-card-header">
                    <div className="value-card-icon">{getIcon(val.icon)}</div>
                    <h4 className="value-card-title">{val.title}</h4>
                  </div>
                  <p className="value-card-desc">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
