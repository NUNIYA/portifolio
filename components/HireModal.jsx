'use client';
import { useState, useEffect, useRef } from 'react';
import styles from './HireModal.module.css';

export default function HireModal({ isOpen, onClose }) {
  const [projectType, setProjectType] = useState('Full-Stack Web App');
  const [engagement, setEngagement] = useState('Freelance / Project');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = 'nuniyat.g@gmail.com';

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSuccess(false);
      setMessage('');
      setIsSubmitting(false);
      setCopied(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!isOpen) return null;

  const getSubject = () => `Portfolio Inquiry: ${projectType}`;
  const getBody = () =>
    `Hi Nuniyat,\n\nI visited your portfolio and would love to connect.\n\nProject/Role Type: ${projectType}\nEngagement: ${engagement}\n\nMessage:\n${message || '[No message provided]'}\n\nBest regards,\n[Your Name]\n[Your Contact Info]`;

  // Gmail web compose — works in any browser, no email client needed
  const getGmailLink = () => {
    const to = encodeURIComponent(email);
    const su = encodeURIComponent(getSubject());
    const body = encodeURIComponent(getBody());
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`;
  };

  // mailto: — works if the user has Outlook / Apple Mail etc. configured
  const getMailtoLink = () => {
    const subject = encodeURIComponent(getSubject());
    const body = encodeURIComponent(getBody());
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 900);
  };

  const handleCopyEmail = () => {
    const text = `To: ${email}\nSubject: ${getSubject()}\n\n${getBody()}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleCloseSuccess = () => {
    setSuccess(false);
    setMessage('');
    onClose();
  };

  const projectOptions = [
    { label: 'Full-Stack Web App', icon: '⚡' },
    { label: 'Frontend Dev', icon: '🎨' },
    { label: 'Full-Time Role', icon: '💼' },
    { label: 'Just Chatting', icon: '☕' },
  ];

  const engagementOptions = [
    'Freelance / Project',
    'Full-Time Employment',
    'Contract / Consulting',
    'Open Source / Collab',
  ];

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      id="hire-modal-backdrop"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
          id="close-modal-btn"
          type="button"
        >
          ×
        </button>

        {!success ? (
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.header}>
              <span className={styles.headerEmoji}>👋</span>
              <h3 className={styles.title}>
                Let&apos;s Build <span className={styles.accent}>Something Together</span>
              </h3>
              <p className={styles.subtitle}>
                Pick a type, set the scope, drop a quick note — and hit send!
              </p>
            </div>

            <div className={styles.section}>
              <label className={styles.label}>What are we building?</label>
              <div className={styles.pillGrid}>
                {projectOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt.label}
                    className={`${styles.pill} ${projectType === opt.label ? styles.pillActive : ''}`}
                    onClick={() => setProjectType(opt.label)}
                    id={`pill-project-${opt.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <span className={styles.pillIcon}>{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <label className={styles.label}>Engagement Model</label>
              <div className={styles.selectGrid}>
                {engagementOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    className={`${styles.selectCard} ${engagement === opt ? styles.selectCardActive : ''}`}
                    onClick={() => setEngagement(opt)}
                    id={`pill-engagement-${opt.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className={`${styles.radioDot} ${engagement === opt ? styles.radioDotFilled : ''}`} />
                    <span className={styles.selectLabel}>{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <label className={styles.label} htmlFor="modal-message">Quick Note</label>
              <textarea
                id="modal-message"
                className={styles.textarea}
                placeholder="e.g. 'Hey Nuniyat, we're building a React dashboard and loved your portfolio!'"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={3}
              />
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isSubmitting}
              id="submit-proposal-btn"
            >
              {isSubmitting ? (
                <span className={styles.spinnerRow}>
                  <span className={styles.spinner} />
                  Drafting your proposal...
                </span>
              ) : (
                <>
                  Draft Proposal Email
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </>
              )}
            </button>
          </form>
        ) : (
          <div className={styles.successState}>
            <div className={styles.successIcon}>✨</div>
            <h4 className={styles.successTitle}>Proposal Ready!</h4>
            <p className={styles.successText}>
              Choose how you want to send your message to <strong>nuniyat.g@gmail.com</strong>:
            </p>

            {/* Option 1: Gmail in browser — most reliable */}
            <a
              href={getGmailLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.gmailBtn}
              id="open-gmail-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.364l-6.545-4.636v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.273l6.545-4.636 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
              Open in Gmail (Browser)
            </a>

            {/* Option 2: mailto for desktop clients */}
            <a
              href={getMailtoLink()}
              className={styles.mailtoBtn}
              id="open-mailto-btn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Open Desktop Email App
            </a>

            <div className={styles.dividerRow}>
              <span className={styles.dividerLine} />
              <span className={styles.dividerText}>or</span>
              <span className={styles.dividerLine} />
            </div>

            {/* Option 3: Copy to clipboard fallback */}
            <button
              type="button"
              className={`${styles.copyEmailBtn} ${copied ? styles.copyEmailBtnDone : ''}`}
              onClick={handleCopyEmail}
              id="copy-email-btn"
            >
              {copied ? (
                <>✓ Copied to clipboard!</>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copy full email text
                </>
              )}
            </button>

            <button
              type="button"
              className={styles.doneBtnGhost}
              onClick={handleCloseSuccess}
              id="done-close-btn"
            >
              Done, close this
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
