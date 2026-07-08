import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    const system = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    return system;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="portfolio-app">
      {/* Background ambient grids */}
      <div className="ambient-background">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
      </div>

      <Header theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Sivakumar. Built with React.js & Vanilla CSS.</p>
          <div className="footer-credits">
            <span>Bangalore, KA</span>
          </div>
        </div>
      </footer>

      <style>{`
        .portfolio-app {
          position: relative;
          min-height: 100vh;
        }

        .ambient-background {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: -10;
          overflow: hidden;
          pointer-events: none;
        }

        .blob-1, .blob-2 {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          transition: var(--transition-smooth);
        }

        .blob-1 {
          background-color: var(--accent);
          top: -200px;
          right: -200px;
        }

        .blob-2 {
          background-color: var(--accent-secondary);
          bottom: -200px;
          left: -200px;
        }

        [data-theme="light"] .blob-1, [data-theme="light"] .blob-2 {
          opacity: 0.08;
        }

        .footer {
          border-top: 1px solid var(--border-color);
          padding: 2.5rem 0;
          background-color: var(--bg-secondary);
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-muted);
          font-size: 0.9rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-credits {
          display: flex;
          gap: 1rem;
        }

        @media (max-width: 640px) {
          .footer-content {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
