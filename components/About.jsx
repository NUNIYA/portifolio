'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './About.module.css';

const stats = [
  { value: 3.5, label: 'CGPA / 4.0', suffix: '' },
  { value: 5, label: 'Projects Built', suffix: '+' },
  { value: 2, label: 'Internships', suffix: '' },
  { value: 8, label: 'Tech Skills', suffix: '+' },
];

function Counter({ target, suffix, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(parseFloat(current.toFixed(1)));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, active]);
  return <span>{count}{suffix}</span>;
}

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>About Me</div>
        <h2 className={styles.sectionTitle}>
          Crafting digital experiences<br />
          <span className={styles.accent}>with purpose &amp; passion</span>
        </h2>

        <div className={styles.grid}>
          {/* Left: Image + floating badges */}
          <div className={`${styles.imageCol} ${visible ? styles.slideIn : ''}`}>
            <div className={styles.imageWrapper}>
              <div className={styles.imageBorder} />
              <div className={styles.imageInner}>
                <Image
                  src="/nuniyat.png"
                  alt="Nuniyat Getamesay"
                  width={380}
                  height={420}
                  className={styles.profileImg}
                  priority
                  unoptimized
                />
              </div>
              <div className={styles.floatBadge1}>
                <span>🎓</span> AAU, Info Systems
              </div>
              <div className={styles.floatBadge2}>
                <span>📍</span> Addis Ababa, Ethiopia
              </div>
              <div className={styles.floatBadge3}>
                <span>⚡</span> Available Now
              </div>
            </div>
          </div>

          {/* Right: Text + Stats */}
          <div className={`${styles.textCol} ${visible ? styles.fadeIn : ''}`}>
            <p className={styles.bioText}>
              I&apos;m a <strong>Full-Stack Developer</strong> and recent <strong>Information Systems graduate</strong>
              from Addis Ababa University (Class of 2026) with a CGPA of 3.5/4.0.
            </p>
            <p className={styles.bioText}>
              My journey spans internships at <strong>Dart Digital Technologies</strong> and
              <strong> Acatech Technologies</strong>, where I built production-grade web applications
              using modern stacks — from responsive PHP websites to full-stack Next.js platforms.
            </p>
            <p className={styles.bioText}>
              I&apos;m passionate about building solutions that make a real difference — like
              <strong> Fix-Link</strong>, a marketplace connecting Ethiopians with skilled professionals,
              or the <strong>ALX KMS</strong> designed to accelerate collaborative learning.
            </p>

            <div className={styles.stats}>
              {stats.map((s, i) => (
                <div key={i} className={styles.statCard}>
                  <div className={styles.statValue}>
                    <Counter target={s.value} suffix={s.suffix} active={visible} />
                  </div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className={styles.langRow}>
              <div className={styles.langItem}>
                <span className={styles.langFlag}>🇪🇹</span>
                <div>
                  <div className={styles.langName}>Amharic</div>
                  <div className={styles.langLevel}>Native</div>
                </div>
              </div>
              <div className={styles.langItem}>
                <span className={styles.langFlag}>🇬🇧</span>
                <div>
                  <div className={styles.langName}>English</div>
                  <div className={styles.langLevel}>B2–C1 Proficiency</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
