import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

import { portfolioData } from './data/portfolioData';

import './styles/animations.css';
import './styles/style.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    // Default to 'light' mode
    const saved = localStorage.getItem('portfolio-theme');
    return saved ? saved : 'light';
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      addToast(`Switched to ${next} mode`);
      return next;
    });
  };

  const addToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  return (
    <div className="portfolio-app">
      {/* Scroll to top automatically on route changes */}
      <ScrollToTop />

      {/* Ambient Glowing Background */}
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Persistent Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        personal={portfolioData.personal}
      />

      {/* Client-Side Multi-Route Pages (SPA) */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage onSelectProject={setSelectedProject} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage onSelectProject={setSelectedProject} />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage onNotify={addToast} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Persistent Footer */}
      <Footer personal={portfolioData.personal} />

      {/* Interactive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} />
    </div>
  );
}
