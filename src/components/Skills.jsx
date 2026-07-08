import React from 'react';
import { Code, Layout, Cpu, Settings, Globe, Bot } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code size={22} />,
      skills: [
        { name: 'JavaScript (ES6+)', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 92 }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Layout size={22} />,
      skills: [
        { name: 'React.js', level: 96 },
        { name: 'Next.js', level: 85 },
        { name: 'React Native', level: 80 },
        { name: 'Redux Toolkit / RTK Query', level: 92 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Material-UI / Ant Design', level: 88 }
      ]
    },
    {
      title: 'Web Development',
      icon: <Globe size={22} />,
      skills: [
        { name: 'Responsive Web Design', level: 95 },
        { name: 'Performance Optimization', level: 90 },
        { name: 'Cross-Browser Compatibility', level: 92 },
        { name: 'Unit Testing', level: 80 }
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: <Settings size={22} />,
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'Webpack / Vite', level: 88 },
        { name: 'Postman', level: 92 },
        { name: 'JIRA / Agile Tools', level: 85 }
      ]
    },
    {
      title: 'Computer Science Core',
      icon: <Cpu size={22} />,
      skills: [
        { name: 'RESTful API Integration', level: 95 },
        { name: 'Data Structures', level: 82 },
        { name: 'Algorithms', level: 80 }
      ]
    },
    {
      title: 'AI Skills & Tools',
      icon: <Bot size={22} />,
      skills: [
        { name: 'Prompt Engineering', level: 90 },
        { name: 'Gemini / ChatGPT / LLMs', level: 85 },
        { name: 'Cursor AI / Antigravity', level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className="grid-3">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skills-card glass-panel">
              <div className="category-header">
                <div className="category-icon-wrapper">
                  {category.icon}
                </div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
        }

        .skills-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
        }

        .category-icon-wrapper {
          color: var(--accent);
          background: var(--accent-light);
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .category-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .skill-name {
          color: var(--text-secondary);
        }

        .skill-percentage {
          color: var(--accent);
        }

        .skill-bar-bg {
          height: 6px;
          background: var(--bg-tertiary);
          border-radius: 10px;
          overflow: hidden;
          width: 100%;
        }

        .skill-bar-fill {
          height: 100%;
          border-radius: 10px;
          background: linear-gradient(90deg, var(--accent), var(--accent-secondary));
          transition: width 1s ease-in-out;
        }

        .skills-card:hover .skill-bar-fill {
          box-shadow: 0 0 10px var(--accent-glow);
        }
      `}</style>
    </section>
  );
}
