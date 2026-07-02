'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Experience.module.css';

const timeline = [
  {
    type: 'work',
    title: 'Full-Stack Developer (Internship)',
    org: 'Acatech Technologies',
    period: '07/2025 – 10/2025',
    location: 'Addis Ababa, Ethiopia',
    points: [
      'Contributed to a full-stack inventory management application using Next.js',
      'Participated in backend configuration and database migration setup',
      'Collaborated in an agile team environment with code reviews and Git workflow',
    ],
    color: 'var(--accent-pink)',
    icon: '💼',
  },
  {
    type: 'work',
    title: 'Web Developer (Internship & Contract)',
    org: 'Dart Digital Technologies',
    period: '06/2024 – 04/2025',
    location: 'Addis Ababa, Ethiopia',
    points: [
      'Developed and maintained responsive websites using HTML, CSS, JavaScript, and PHP',
      'Executed UI/UX design via Figma for client-facing applications',
      'Managed version control and deployments using Git',
    ],
    color: 'var(--accent-blue)',
    icon: '🌐',
  },
  {
    type: 'education',
    title: 'B.Sc. in Information Systems',
    org: 'Addis Ababa University',
    period: 'Graduated: 2026',
    location: 'Addis Ababa, Ethiopia',
    points: [
      'CGPA: 3.5 / 4.0 — All coursework conducted in English',
      'Relevant: Data Structures & Algorithms, OOP (Java), Databases, Software Engineering',
      'Organizing Team Member — Information Systems Day, AAU',
      'Volunteer — CSO Week / EPPA Conference',
    ],
    color: 'var(--accent-pastel-purple)',
    icon: '🎓',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className={styles.experience} ref={ref}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>My Journey</div>
        <h2 className={styles.sectionTitle}>
          Experience &amp; <span className={styles.accent}>Education</span>
        </h2>
        <p className={styles.subtitle}>
          My professional and academic milestones that shaped who I am as a developer.
        </p>

        <div className={styles.timeline}>
          <div className={`${styles.timelineLine} ${visible ? styles.lineGrow : ''}`} />

          {timeline.map((item, i) => (
            <div
              key={i}
              className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? 'translateX(0)'
                  : `translateX(${i % 2 === 0 ? '-60px' : '60px'})`,
                transition: `all 0.7s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.2}s`,
              }}
            >
              <div className={styles.timelineDot} style={{ borderColor: item.color, boxShadow: `0 0 20px ${item.color}40` }}>
                <span>{item.icon}</span>
              </div>

              <div className={styles.card} style={{ borderColor: `${item.color}25` }}>
                <div className={styles.cardTop}>
                  <span
                    className={styles.typeBadge}
                    style={{
                      color: item.color,
                      background: `${item.color}15`,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    {item.type === 'work' ? '💼 Work' : '🎓 Education'}
                  </span>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <div className={styles.orgRow}>
                  <span className={styles.org} style={{ color: item.color }}>{item.org}</span>
                  <span className={styles.location}>📍 {item.location}</span>
                </div>
                <ul className={styles.points}>
                  {item.points.map((p, j) => (
                    <li key={j} className={styles.point}>
                      <span className={styles.bullet} style={{ background: item.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
