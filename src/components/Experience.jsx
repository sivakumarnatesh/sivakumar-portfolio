import React, { useState } from 'react';
import { Calendar, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

export default function Experience() {
  const [expandedId, setExpandedId] = useState(0); // Auto-expand first one

  const experienceData = [
    {
      id: 0,
      role: 'Product Engineer',
      company: 'Sketch Brahma - Novopay',
      location: 'Bangalore, KA',
      period: 'Aug 2024 – Present',
      bullets: [
        'Engineered business-critical modules including HDFC Savings Account and Complaint Management, optimizing the digital onboarding experience for agents.',
        'Orchestrated secure KYC Verification flows by integrating OVD (Voter ID, Passport) and Aadhaar-based OTP authentication, ensuring regulatory compliance.',
        'Actively collaborated in the full SDLC, from requirement analysis to feature planning, resulting in a 20% improvement in deployment reliability.'
      ],
      tags: ['React.js', 'Redux', 'Material UI', 'REST APIs', 'Secure Auth', 'SDLC']
    },
    {
      id: 1,
      role: 'Associate R and D',
      company: 'Kovaion',
      location: 'Bangalore, KA',
      period: 'Aug 2023 – Jul 2024',
      bullets: [
        'Architected a large-scale HRMS for Canara Bank using React and RTK Query, streamlining internal communication between 10k+ employees and management.',
        'Engineered a custom reusable component library, reducing development time for future features by approximately 30%.',
        'Optimized application performance by implementing advanced patterns like debouncing, throttling, and memoization for complex REST API integrations.'
      ],
      tags: ['React.js', 'RTK Query', 'Component Library', 'Performance Optimization', 'Memoization']
    },
    {
      id: 2,
      role: 'Software Development Engineer',
      company: 'Fibonalabs',
      location: 'Bangalore, KA',
      period: 'Dec 2021 – Aug 2023',
      bullets: [
        'Delivered end-to-end web solutions by translating high-fidelity Figma designs into responsive, production-ready code for diverse client portfolios.',
        'Collaborated in an Agile environment with cross-functional teams to iterate on client specifications, ensuring 100% alignment with stakeholder expectations.'
      ],
      tags: ['JavaScript', 'HTML5/CSS3', 'Responsive Design', 'Figma to Code', 'Agile']
    }
  ];

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="experience-section section">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="timeline">
          {experienceData.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            const isExpanded = expandedId === exp.id;
            
            return (
              <div 
                key={exp.id} 
                className={`timeline-item ${isLeft ? 'left' : 'right'}`}
              >
                <div 
                  className={`timeline-content glass-panel ${isExpanded ? 'active' : ''}`}
                  onClick={() => toggleExpand(exp.id)}
                >
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-role">{exp.role}</h3>
                      <div className="experience-company-row">
                        <Briefcase size={16} className="experience-icon" />
                        <span>{exp.company}</span>
                        <span className="dot">•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="experience-toggle-indicator">
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </div>

                  <div className="experience-period">
                    <Calendar size={14} className="experience-icon" />
                    <span>{exp.period}</span>
                  </div>

                  {isExpanded && (
                    <div className="experience-details">
                      <ul className="experience-bullets">
                        {exp.bullets.map((bullet, index) => (
                          <li key={index}>{bullet}</li>
                        ))}
                      </ul>
                      
                      <div className="experience-tags">
                        {exp.tags.map((tag, index) => (
                          <span key={index} className="experience-tag-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: var(--bg-secondary);
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .experience-role {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .experience-company-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--accent);
          font-weight: 550;
          font-size: 0.95rem;
          flex-wrap: wrap;
        }

        .experience-icon {
          color: var(--text-muted);
        }

        .dot {
          color: var(--text-muted);
        }

        .experience-period {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.85rem;
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .experience-toggle-indicator {
          color: var(--text-muted);
          background: var(--bg-tertiary);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .timeline-content:hover .experience-toggle-indicator {
          background: var(--accent-light);
          color: var(--accent);
        }

        .experience-details {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .experience-bullets {
          list-style-type: none;
          padding-left: 0;
          margin-bottom: 1.25rem;
        }

        .experience-bullets li {
          position: relative;
          padding-left: 1.25rem;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .experience-bullets li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--accent);
          font-weight: bold;
        }

        .experience-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .experience-tag-pill {
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.75rem;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          transition: var(--transition-smooth);
        }

        .timeline-content.active {
          border-color: var(--accent);
          box-shadow: 0 10px 30px -10px var(--accent-glow);
        }

        .timeline-content.active .experience-tag-pill {
          border-color: rgba(99, 102, 241, 0.3);
          color: var(--accent);
          background: var(--accent-light);
        }
      `}</style>
    </section>
  );
}
