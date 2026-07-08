import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    // Real POST API integration
    fetch('/.netlify/functions/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((data) => {
            throw new Error(data.error || 'Failed to submit form.');
          });
        }
        return res.json();
      })
      .then((data) => {
        setIsSubmitting(false);
        setStatus({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', message: '' });
      })
      .catch((err) => {
        setIsSubmitting(false);
        setStatus({ type: 'error', message: err.message || 'An error occurred. Please try again.' });
      });
  };

  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="grid-2">
          {/* Contact Details info */}
          <div className="contact-info-panel">
            <h3 className="contact-panel-title">Let's build something amazing together</h3>
            <p className="contact-panel-desc">
              Whether you are looking to hire a Senior Frontend Developer, discuss product strategy, or just want to chat about React reconciliation and performance, feel free to drop a message!
            </p>

            <div className="contact-details-list">
              <a href="mailto:sivakumarnatesh@gmail.com" className="contact-detail-item glass-panel">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">sivakumarnatesh@gmail.com</span>
                </div>
              </a>

              <a href="tel:+919080087951" className="contact-detail-item glass-panel">
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 90800 87951</span>
                </div>
              </a>

              <div className="contact-detail-item glass-panel">
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">Bangalore, KA, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-panel glass-panel">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  className="form-input form-textarea"
                  required
                ></textarea>
              </div>

              {status.message && (
                <div className={`status-banner ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
        }

        .contact-panel-title {
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }

        .contact-panel-desc {
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 500px;
          line-height: 1.7;
        }

        .contact-details-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .contact-detail-item {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.25rem;
          cursor: pointer;
        }

        .contact-icon-box {
          background: var(--accent-light);
          color: var(--accent);
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(99, 102, 241, 0.2);
          transition: var(--transition-bounce);
        }

        .contact-detail-item:hover .contact-icon-box {
          background: var(--accent);
          color: white;
          transform: rotate(10deg);
        }

        .contact-label {
          display: block;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .contact-value {
          font-size: 1rem;
          font-weight: 550;
          color: var(--text-primary);
        }

        /* Form styling */
        .contact-form-panel {
          padding: 2.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-input {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.8rem 1rem;
          border-radius: 8px;
          transition: var(--transition-smooth);
          outline: none;
          font-size: 0.95rem;
        }

        .form-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-glow);
          background: var(--bg-secondary);
        }

        .form-textarea {
          resize: vertical;
        }

        .status-banner {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border-radius: 6px;
          font-size: 0.9rem;
        }

        .status-banner.success {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .status-banner.error {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        .submit-btn {
          width: 100%;
          justify-content: center;
        }
      `}</style>
    </section>
  );
}
