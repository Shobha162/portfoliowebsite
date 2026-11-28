import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { portfolioData } from './data/portfolioData';

import './styles/animations.css';
import './styles/style.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    // Default to 'light' mode as requested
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
      {/* Ambient Glowing Background */}
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        personal={portfolioData.personal}
      />

      <main>
        {/* Hero Section */}
        <Hero personal={portfolioData.personal} />

        {/* Quick Highlights Stats */}
        <Stats stats={portfolioData.stats} />

        {/* About Section */}
        <About
          about={portfolioData.about}
          personal={portfolioData.personal}
        />

        {/* Skills Section */}
        <Skills
          skills={portfolioData.skills}
          categories={portfolioData.skillCategories}
        />

        {/* Projects Section */}
        <Projects
          projects={portfolioData.projects}
          categories={portfolioData.projectCategories}
          onSelectProject={setSelectedProject}
        />

        {/* Career Timeline */}
        <Timeline
          timeline={portfolioData.timeline}
          categories={portfolioData.timelineCategories}
        />

        {/* Contact Section */}
        <Contact
          contact={portfolioData.contact}
          onNotify={addToast}
        />
      </main>

      {/* Footer */}
      <Footer personal={portfolioData.personal} />

      {/* Deep-Dive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Notification Toast Alert */}
      <Toast toasts={toasts} />
    </div>
  );
}
