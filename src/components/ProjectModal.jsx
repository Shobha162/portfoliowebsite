import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay is-open"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) onClose();
      }}
    >
      <div className="modal-card">
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-thumb">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="modal-content">
          <h2 className="modal-title">{project.title}</h2>
          <div className="modal-subtitle">{project.subtitle}</div>
          <p className="project-description">{project.description}</p>

          <h4 className="modal-section-title">Key Architectural Features:</h4>
          <ul className="modal-highlights">
            {project.highlights.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>

          <h4 className="modal-section-title">Technologies Used:</h4>
          <div className="project-tags">
            {project.tags.map((t, idx) => (
              <span key={idx} className="tech-tag">
                {t}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{project.category === 'apps' ? 'Open Live App' : 'View Live Project'}</span>
              <ExternalLink size={16} />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Source Code</span>
                <GithubIcon size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
