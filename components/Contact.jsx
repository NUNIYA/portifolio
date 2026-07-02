'use client';
import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact({ onOpenHire }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('nuniyat.g@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>Get In Touch</div>
        <h2 className={styles.sectionTitle}>
          Let&apos;s Work <span className={styles.accent}>Together</span>
        </h2>
        <p className={styles.subtitle}>
          I&apos;m actively looking for opportunities — internships, junior roles, and freelance projects.
          My inbox is always open. Whether you have a question or just want to say hi, I&apos;ll get back to you!
        </p>

        <div className={styles.grid}>
          {/* Contact Cards */}
          <div className={styles.infoCol}>
            <div className={styles.infoCard} id="contact-email-card">
              <div className={styles.infoIcon} style={{ background: 'rgba(255, 175, 204, 0.1)', borderColor: 'rgba(255, 175, 204, 0.3)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-pink)" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Email</span>
                <a href="mailto:nuniyat.g@gmail.com" className={styles.infoValue}>nuniyat.g@gmail.com</a>
              </div>
              <button className={styles.copyBtn} onClick={copyEmail} id="copy-email-btn" title="Copy email">
                {copied ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                  </svg>
                )}
              </button>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon} style={{ background: 'rgba(189, 224, 254, 0.1)', borderColor: 'rgba(189, 224, 254, 0.3)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18L6.58 2a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Phone</span>
                <a href="tel:+251900799592" className={styles.infoValue}>+251 900 799 592</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon} style={{ background: 'rgba(200, 182, 255, 0.1)', borderColor: 'rgba(200, 182, 255, 0.3)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-pastel-purple)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Location</span>
                <span className={styles.infoValue}>Addis Ababa, Ethiopia 🇪🇹</span>
              </div>
            </div>

            <div className={styles.socialSection}>
              <p className={styles.socialLabel}>Find me on</p>
              <div className={styles.socialBtns}>
                <a
                  href="https://github.com/NUNIYA"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialBtn}
                  id="contact-github"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/>
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/nuniyat-getamesay-467a992a3/"
                  target="_blank"
                  rel="noreferrer"
                  className={`${styles.socialBtn} ${styles.linkedinBtn}`}
                  id="contact-linkedin"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* CTA Side */}
          <div className={styles.ctaCol}>
            <div className={styles.ctaCard}>
              <div className={styles.ctaGlow} />
              <div className={styles.ctaIcon}>✉️</div>
              <h3 className={styles.ctaTitle}>Ready to build something amazing?</h3>
              <p className={styles.ctaText}>
                I bring strong fundamentals, a drive for clean code, and a passion for building
                products that solve real problems. Let&apos;s connect!
              </p>
              <button onClick={onOpenHire} className={styles.ctaBtn} id="contact-hire-btn">
                Send Me an Email
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
              <div className={styles.ctaAvailability}>
                <span className={styles.availDot} />
                Available for full-time &amp; freelance opportunities
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
