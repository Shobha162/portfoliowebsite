import React, { useState } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function Timeline({ timeline, categories }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = categories || [
    { id: 'all', name: 'All Milestones' },
    { id: 'experience', name: 'Work Experience' },
    { id: 'education', name: 'Education' }
  ];

  const filteredTimeline =
    activeFilter === 'all'
      ? timeline
      : timeline.filter((item) => item.type === activeFilter);

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="badge">Career &amp; Education</span>
          <h2 className="section-title">
            Experience &amp; <span>Education</span>
          </h2>
          <p className="section-subtitle">
            Professional software engineering experience, corporate milestones, and academic foundation.
          </p>
        </div>

        {/* Category Filters */}
        <div className="filter-tabs" style={{ marginBottom: '45px' }}>
          {filterTabs.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {filteredTimeline.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot">
                {item.type === 'education' ? (
                  <GraduationCap
                    size={13}
                    color="#ffffff"
                    style={{ position: 'relative', top: '-1px', left: '0px' }}
                  />
                ) : (
                  <Briefcase
                    size={13}
                    color="#ffffff"
                    style={{ position: 'relative', top: '-1px', left: '0px' }}
                  />
                )}
              </div>
              <div className="timeline-card glass-card glow-card">
                <div className="timeline-header">
                  <div>
                    <h4 className="timeline-role">{item.role}</h4>
                    <div className="timeline-company-title">
                      <strong>{item.company}</strong>
                      {item.employmentType && (
                        <span className="timeline-emp-type"> • {item.employmentType}</span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`timeline-badge ${
                      item.badge === 'Current Role' ? 'badge-current' : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="timeline-meta">
                  <span className="timeline-meta-item">
                    <Calendar size={14} />
                    <span>
                      {item.year} {item.duration ? `(${item.duration})` : ''}
                    </span>
                  </span>
                  {item.location && (
                    <span className="timeline-meta-item">
                      <MapPin size={14} />
                      <span>{item.location}</span>
                    </span>
                  )}
                </div>

                <p className="timeline-desc">{item.description}</p>

                {item.skills && item.skills.length > 0 && (
                  <div className="timeline-skills">
                    {item.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="timeline-skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
