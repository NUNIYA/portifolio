'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

const skillGroups = [
  {
    category: 'Languages',
    icon: '⌨️',
    skills: [
      { name: 'JavaScript', icon: '🟨', level: 90 },
      { name: 'Python', icon: '🐍', level: 80 },
      { name: 'Java', icon: '☕', level: 75 },
      { name: 'PHP', icon: '🐘', level: 78 },
      { name: 'C++', icon: '⚙️', level: 70 },
      { name: 'C#', icon: '🔷', level: 68 },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '📦',
    skills: [
      { name: 'React', icon: '⚛️', level: 92 },
      { name: 'Next.js', icon: '▲', level: 88 },
      { name: 'Node.js', icon: '🟢', level: 82 },
      { name: 'Express.js', icon: '🚂', level: 80 },
      { name: 'Laravel', icon: '🔴', level: 72 },
      { name: '.NET 10', icon: '🔵', level: 65 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    skills: [
      { name: 'MongoDB', icon: '🍃', level: 85 },
      { name: 'MySQL', icon: '🐬', level: 80 },
    ],
  },
  {
    category: 'Tools & Design',
    icon: '🛠️',
    skills: [
      { name: 'Figma', icon: '🎨', level: 82 },
      { name: 'Git', icon: '🌿', level: 88 },
      { name: 'PlantUML', icon: '📐', level: 75 },
      { name: 'VS Code', icon: '💻', level: 95 },
    ],
  },
];

function SkillBar({ level, active }) {
  return (
    <div className={styles.bar}>
      <div
        className={styles.barFill}
        style={{ width: active ? `${level}%` : '0%' }}
      />
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>Tech Stack</div>
        <h2 className={styles.sectionTitle}>
          Skills &amp; <span className={styles.accent}>Technologies</span>
        </h2>
        <p className={styles.subtitle}>
          Tools and technologies I&apos;ve worked with across internships, university projects, and personal builds.
        </p>

        <div className={styles.groups}>
          {skillGroups.map((group, gi) => (
            <div
              key={gi}
              className={styles.groupCard}
              style={{ transitionDelay: `${gi * 0.1}s`, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)' }}
            >
              <div className={styles.groupHeader}>
                <span className={styles.groupIcon}>{group.icon}</span>
                <span className={styles.groupCategory}>{group.category}</span>
              </div>
              <div className={styles.skillsList}>
                {group.skills.map((skill, si) => (
                  <div key={si} className={styles.skillItem}>
                    <div className={styles.skillTop}>
                      <div className={styles.skillName}>
                        <span className={styles.skillIcon}>{skill.icon}</span>
                        {skill.name}
                      </div>
                      <span className={styles.skillLevel}>{skill.level}%</span>
                    </div>
                    <SkillBar level={skill.level} active={visible} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
