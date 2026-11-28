import React, { useState } from 'react';
import { Code, Server, Layers, Wrench, CheckCircle } from 'lucide-react';

export default function Skills({ skills, categories }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const getSkillIcon = (category) => {
    switch (category) {
      case 'frontend': return <Code size={20} color="#38bdf8" />;
      case 'backend': return <Server size={20} color="#a855f7" />;
      case 'libraries': return <Layers size={20} color="#10b981" />;
      case 'tools': return <Wrench size={20} color="#f59e0b" />;
      default: return <CheckCircle size={20} color="#6366f1" />;
    }
  };

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="badge">Technical Arsenal</span>
          <h2 className="section-title">
            My Technical <span>Skills &amp; Stack</span>
          </h2>
          <p className="section-subtitle">
            A carefully curated set of tools, languages, and frameworks I use to design, develop, and deploy production software.
          </p>
        </div>

        {/* Category Filters */}
        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-card glow-card">
              <div className="skill-icon-wrapper">
                {getSkillIcon(skill.category)}
              </div>
              <div className="skill-info">
                <div className="skill-name-row">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-badge">{skill.badge || skill.level}</span>
                </div>
                <span className="skill-level-text">{skill.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
