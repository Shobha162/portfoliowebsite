import React, { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects({ projects, categories, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="badge">Portfolio Works</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Each project showcases real-world problem solving, responsive user interface design, and clean backend integration.
          </p>
        </div>

        {/* Project Filters */}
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

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card glow-card">
              <div className="project-thumb">
                <img src={project.image} alt={project.title} loading="lazy" />
                {project.featured && (
                  <span className="project-featured-badge">Featured</span>
                )}
              </div>
              <div className="project-body">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">
                  {project.subtitle || project.description}
                </p>

                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <ExternalLink size={16} />
                    <span>{project.category === 'apps' ? 'Live App' : 'Live Website'}</span>
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <GithubIcon size={16} />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    className="project-details-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    Details &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
