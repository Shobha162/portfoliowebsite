import React, { useState } from 'react';
import { Mail, MapPin, Briefcase, Send, Check } from 'lucide-react';

export default function Contact({ contact, onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    onNotify('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    setTimeout(() => {
      setSending(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      onNotify('Thank you! Your message was sent successfully.');
    }, 800);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="badge">Let's Connect</span>
          <h2 className="section-title">
            <span>{contact.heading}</span>
          </h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          {/* Left Info Column */}
          <div className="contact-info-column">
            <div className="contact-info-list">
              {/* Email Card */}
              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <Mail size={22} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Email Address</span>
                  <div className="contact-item-value">{contact.email}</div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy Email"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Location Card */}
              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <MapPin size={22} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Location</span>
                  <div className="contact-item-value">{contact.location}</div>
                </div>
              </div>

              {/* Availability Status */}
              <div className="contact-card-item">
                <div className="contact-icon-box">
                  <Briefcase size={22} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Work Status</span>
                  <div className="contact-item-value">{contact.availability}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="contact-form-column">
            <form className="glass-card contact-form" onSubmit={handleSubmit}>
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="formName" className="form-label">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="formName"
                    className="form-control"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="formEmail" className="form-label">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="formEmail"
                    className="form-control"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="formSubject" className="form-label">
                  Subject
                </label>
                <input
                  type="text"
                  id="formSubject"
                  className="form-control"
                  placeholder="Project inquiry / Full-time role opportunity"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="formMessage" className="form-label">
                  Message
                </label>
                <textarea
                  id="formMessage"
                  className="form-control"
                  placeholder="Hi Shobha, we would love to discuss a project / role with you..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-interactive"
                style={{ width: '100%' }}
                disabled={sending}
              >
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
