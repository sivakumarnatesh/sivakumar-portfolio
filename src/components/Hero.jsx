import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';

export default function Hero() {
  const socialLinks = [
    { 
      icon: <Mail size={20} />, 
      url: 'mailto:sivakumarnatesh@gmail.com', 
      label: 'sivakumarnatesh@gmail.com' 
    },
    { 
      icon: <Phone size={20} />, 
      url: 'tel:+919080087951', 
      label: '+91 90800 87951' 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ), 
      url: 'https://linkedin.com/in/sivakumar2699', 
      label: 'LinkedIn' 
    },
    { 
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ), 
      url: 'https://github.com/sivakumarnatesh', 
      label: 'GitHub' 
    }
  ];

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section section">
      <div className="hero-container container grid-2">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="pulse-dot"></span>
            Available for Senior Roles
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Sivakumar</span>
          </h1>
          <h2 className="hero-subtitle">Senior Frontend & Product Engineer</h2>
          <p className="hero-description">
            I specialize in architecting high-performance web and mobile systems. With 4+ years of expertise in the React ecosystem, fintech systems, and modular custom library development, I bridge the gap between high-fidelity designs and robust, production-grade applications.
          </p>

          <div className="hero-meta">
            <div className="meta-item">
              <MapPin size={18} className="meta-icon" />
              <span>Bangalore, KA, India</span>
            </div>
          </div>

          <div className="hero-actions-row">
            <button className="btn btn-primary" onClick={() => handleScrollTo('projects')}>
              View My Work <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => handleScrollTo('contact')}>
              Let's Connect
            </button>
          </div>

          <div className="hero-socials">
            {socialLinks.map((link, idx) => (
              <a 
                key={idx} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon-btn"
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-image-container">
          <div className="image-wrapper glass-panel">
            <div className="image-glow"></div>
            <img 
              src={profilePhoto} 
              alt="Sivakumar" 
              className="profile-img" 
            />
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
        }

        .hero-container {
          align-items: center;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--accent-light);
          color: var(--accent);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(99, 102, 241, 0.2);
          margin-bottom: 1.5rem;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background-color: #10b981;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
          }
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -1px;
        }

        .hero-title .highlight {
          background: linear-gradient(135deg, var(--accent), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .hero-description {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 540px;
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        .hero-meta {
          margin-bottom: 2rem;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .meta-icon {
          color: var(--accent);
        }

        .hero-actions-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .hero-socials {
          display: flex;
          gap: 1rem;
        }

        .social-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: var(--transition-bounce);
        }

        .social-icon-btn:hover {
          transform: translateY(-5px);
          background: var(--accent);
          color: white;
          border-color: var(--accent);
          box-shadow: 0 5px 15px var(--accent-glow);
        }

        /* Image Styling */
        .hero-image-container {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .image-wrapper {
          position: relative;
          padding: 1rem;
          border-radius: 24px;
          overflow: hidden;
          width: 340px;
          height: 420px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 16px;
          z-index: 2;
          transition: var(--transition-smooth);
        }

        .image-wrapper:hover .profile-img {
          transform: scale(1.02);
        }

        .image-glow {
          position: absolute;
          width: 150px;
          height: 150px;
          background: var(--accent);
          filter: blur(80px);
          bottom: 20px;
          right: 20px;
          z-index: 1;
          opacity: 0.5;
        }

        @media (max-width: 968px) {
          .hero-title {
            font-size: 3rem;
          }
          .hero-subtitle {
            font-size: 1.5rem;
          }
          .image-wrapper {
            width: 280px;
            height: 350px;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 100px;
          }
          .hero-container {
            display: flex;
            flex-direction: column-reverse;
            gap: 3rem;
            text-align: center;
          }
          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-meta {
            display: flex;
            justify-content: center;
          }
          .hero-actions-row {
            justify-content: center;
          }
          .hero-socials {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
