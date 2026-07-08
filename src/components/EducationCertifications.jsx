import React from 'react';
import { Award, BookOpen, Calendar, MapPin, CheckCircle } from 'lucide-react';

export default function EducationCertifications() {
  const certifications = [
    {
      title: 'Namaste React',
      issuer: 'Akshay Saini',
      date: 'March 2024',
      details: 'Intensive specialization in React reconciliation algorithm, Fiber architecture, Virtual DOM, custom hooks, and high-level state management patterns.'
    }
  ];

  const education = [
    {
      degree: 'BE in Computer Science',
      school: 'PSNA Engineering College',
      gpa: '8.0/10.0',
      period: 'Aug 2017 – July 2021',
      details: 'Active Contributor: Participated in regional tech symposiums and workshops focused on Full-Stack Development and Open Source.'
    }
  ];

  return (
    <section id="education" className="edu-cert-section section">
      <div className="container">
        <h2 className="section-title">Education & Certifications</h2>

        <div className="grid-2">
          {/* Certifications Card */}
          <div className="edu-cert-card glass-panel">
            <div className="edu-cert-header">
              <Award className="edu-cert-icon" size={24} />
              <h3 className="card-heading">Professional Certifications</h3>
            </div>

            <div className="edu-cert-body">
              {certifications.map((cert, idx) => (
                <div key={idx} className="edu-cert-item">
                  <div className="item-title-row">
                    <h4 className="item-title">{cert.title}</h4>
                    <span className="item-date">{cert.date}</span>
                  </div>
                  <h5 className="item-subtitle">by {cert.issuer}</h5>
                  <p className="item-details">{cert.details}</p>
                  
                  <div className="syllabus-tags">
                    <span className="syllabus-tag"><CheckCircle size={12} /> Reconciliation</span>
                    <span className="syllabus-tag"><CheckCircle size={12} /> Virtual DOM</span>
                    <span className="syllabus-tag"><CheckCircle size={12} /> Custom Hooks</span>
                    <span className="syllabus-tag"><CheckCircle size={12} /> Performance</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="edu-cert-card glass-panel">
            <div className="edu-cert-header">
              <BookOpen className="edu-cert-icon" size={24} />
              <h3 className="card-heading">Education History</h3>
            </div>

            <div className="edu-cert-body">
              {education.map((edu, idx) => (
                <div key={idx} className="edu-cert-item">
                  <div className="item-title-row">
                    <h4 className="item-title">{edu.degree}</h4>
                    <span className="item-date">{edu.period}</span>
                  </div>
                  <h5 className="item-subtitle">{edu.school}</h5>
                  <div className="gpa-badge">GPA: {edu.gpa}</div>
                  <p className="item-details">{edu.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .edu-cert-card {
          padding: 2.5rem;
          height: 100%;
        }

        .edu-cert-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.25rem;
          margin-bottom: 2rem;
        }

        .edu-cert-icon {
          color: var(--accent);
        }

        .card-heading {
          font-size: 1.4rem;
          font-weight: 700;
        }

        .edu-cert-body {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .edu-cert-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .item-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .item-title {
          font-size: 1.2rem;
          color: var(--text-primary);
        }

        .item-date {
          font-size: 0.85rem;
          color: var(--text-muted);
          background: var(--bg-tertiary);
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          white-space: nowrap;
          border: 1px solid var(--border-color);
        }

        .item-subtitle {
          font-size: 1rem;
          color: var(--accent);
          font-weight: 550;
        }

        .gpa-badge {
          display: inline-block;
          align-self: flex-start;
          font-size: 0.8rem;
          font-weight: 600;
          color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          margin-bottom: 0.5rem;
        }

        .item-details {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .syllabus-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }

        .syllabus-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.75rem;
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          border: 1px solid var(--border-color);
        }

        .syllabus-tag svg {
          color: var(--accent);
        }
      `}</style>
    </section>
  );
}
