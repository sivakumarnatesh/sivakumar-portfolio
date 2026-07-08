import React, { useState } from 'react';
import { ExternalLink, Layers, Smartphone, Globe, Shield, Users, Calendar } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const projectsData = [
    {
      title: 'HDFC Bank: Agent Ecosystem',
      category: 'Enterprise',
      platform: 'Web',
      icon: <Shield className="project-type-icon" size={20} />,
      tech: ['React.js', 'Material UI', 'Redux', 'Secure Auth', 'REST Integration'],
      bullets: [
        'Developed a secure, fintech-focused web portal enabling agents to facilitate instant Savings Accounts, Fixed Deposits, and AEPS (Aadhaar Enabled Payment System) transactions.',
        'Streamlined rural and urban user onboarding, directly driving transaction rates up and operational lag down.'
      ],
      color: '#1e3a8a',
      url: 'https://agentapp.ddp.hdfcbank.com/ddp-agent-portal/ddp/login'
    },
    {
      title: 'Canara Bank: Enterprise HRMS',
      category: 'Enterprise',
      platform: 'Mobile',
      icon: <Users className="project-type-icon" size={20} />,
      tech: ['React Native', 'RTK Query', 'UI Kitten', 'Mobile Dev', 'API Sync'],
      bullets: [
        'Built a cross-platform mobile HR solution for employee self-service serving 10k+ employees and managers.',
        'Features real-time request tracking, manager approval workflows, and offline support with seamless API synchronization.'
      ],
      color: '#0d9488',
      url: 'https://play.google.com/store/apps/details?id=com.canaraHRMS&pcampaignid=web_share'
    },
    {
      title: 'Spatikaa: Service Marketplace',
      category: 'Marketplace',
      platform: 'Web & Mobile',
      icon: <Layers className="project-type-icon" size={20} />,
      tech: ['React.js', 'React Native', 'Ant Design', 'State Management', 'Admin Dashboard'],
      bullets: [
        'Developed a dual-platform application (Mobile/Web) for seamless, multi-role appointment booking.',
        'Engineered a comprehensive Admin Dashboard for managing user roles, provider availability, and service schedules.'
      ],
      color: '#7c3aed'
    }
  ];

  const categories = ['All', 'Web', 'Mobile', 'Enterprise'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(proj => proj.platform.includes(filter) || proj.category === filter);

  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="project-card glass-panel">
              <div className="project-banner" style={{ background: `linear-gradient(135deg, ${project.color}dd, var(--bg-tertiary))` }}>
                <div className="project-platform-badge">
                  {project.platform === 'Mobile' ? <Smartphone size={14} /> : <Globe size={14} />}
                  <span>{project.platform}</span>
                </div>
                <div className="project-icon-circle">
                  {project.icon}
                </div>
              </div>

              <div className="project-info">
                <h3 className="project-title">
                  <span>{project.title}</span>
                  {project.url && (
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="project-link-icon"
                      title="View App"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </h3>
                
                <ul className="project-bullets">
                  {project.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>

                <div className="project-tech-stack">
                  {project.tech.map((t, index) => (
                    <span key={index} className="tech-pill">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          background-color: var(--bg-secondary);
        }

        .filter-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .filter-tab {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.6rem 1.5rem;
          border-radius: 50px;
          cursor: pointer;
          font-weight: 550;
          transition: var(--transition-smooth);
        }

        .filter-tab:hover, .filter-tab.active {
          background: var(--accent);
          color: white;
          border-color: var(--accent);
          box-shadow: 0 4px 15px var(--accent-glow);
        }

        .project-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          height: 100%;
        }

        .project-banner {
          height: 160px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid var(--border-color);
        }

        .project-platform-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--glass-border);
          color: var(--text-primary);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .project-info {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 1rem;
        }

        .project-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text-primary);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
        }

        .project-link-icon {
          color: var(--accent);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          transition: var(--transition-bounce);
        }

        .project-link-icon:hover {
          transform: scale(1.1) rotate(45deg);
          background: var(--accent);
          color: white;
          border-color: var(--accent);
          box-shadow: 0 4px 10px var(--accent-glow);
        }

        .project-bullets {
          list-style: none;
          padding: 0;
          flex-grow: 1;
        }

        .project-bullets li {
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .project-bullets li::before {
          content: '✔';
          position: absolute;
          left: 0;
          color: var(--accent);
          font-size: 0.85rem;
        }

        .project-tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: auto;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
        }

        .tech-pill {
          font-size: 0.75rem;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
        }

        .project-card:hover .project-icon-circle {
          transform: scale(1.1);
          color: var(--accent);
          border-color: var(--accent);
        }
      `}</style>
    </section>
  );
}
