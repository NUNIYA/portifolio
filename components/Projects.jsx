'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';

const projects = [
  {
    id: 'fix-link',
    title: 'Fix-Link',
    subtitle: 'Digital Service Marketplace',
    description:
      'A full-scale marketplace connecting Ethiopian customers with verified professionals — electricians, plumbers, lawyers, accountants, and freelancers. Features real-time service matching, escrow-based payments, milestone tracking, RBAC, identity verification, and an admin dashboard.',
    tags: ['React', 'Next.js', 'API Integration', 'Marketplace'],
    category: 'full-stack',
    github: 'https://github.com/orgs/fix-link/repositories',
    live: null,
    highlight: true,
    status: 'Complete',
    statusColor: '#10b981',
  },
  {
    id: 'note-app',
    title: 'Note Taking App',
    subtitle: 'Full-Stack Web Application',
    description:
      'A full-stack note-taking application built with Node.js, Express, and EJS templating. Uses MongoDB for persistent storage and follows MVC architecture for clean, maintainable code organization.',
    tags: ['Node.js', 'Express', 'EJS', 'MongoDB', 'MVC'],
    category: 'full-stack',
    github: 'https://github.com/NUNIYA/note_taking-app',
    live: null,
    highlight: false,
    status: 'Complete',
    statusColor: '#10b981',
  },
  {
    id: 'alx-kms',
    title: 'ALX Knowledge Management System',
    subtitle: 'Team Project — Tailored for ALX',
    description:
      'A knowledge management system built to accelerate collaborative learning for ALX cohorts. Features structured knowledge sharing, search, and role-based access tailored to the ALX community.',
    tags: ['Full-Stack', 'KMS', 'Team Project', 'Vercel'],
    category: 'full-stack',
    github: null,
    live: 'https://alx-km-system-asem-cpzblc91d-nuniyas-projects.vercel.app/login',
    highlight: false,
    status: 'Complete',
    statusColor: '#10b981',
  },
  {
    id: 'dart-residential',
    title: 'Dart Residential',
    subtitle: 'Contract — Dart Digital Technologies',
    description:
      "A responsive corporate website for Dart Digital Technologies' construction & real estate SaaS platform. Built with HTML, CSS, JavaScript, and PHP. Designed in Figma and version-controlled with Git.",
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Figma', 'Contract'],
    category: 'frontend',
    github: null,
    live: 'https://dev.dartdigitaltech.com/DartResedential/',
    highlight: false,
    status: 'Live',
    statusColor: '#06b6d4',
  },
  {
    id: 'inventory-app',
    title: 'Inventory Management System',
    subtitle: 'Internship — Acatech Technologies',
    description:
      'A full-stack inventory management application developed during my internship at Acatech Technologies. Built with Next.js, featuring backend configuration, database migration setup, and full CRUD operations.',
    tags: ['Next.js', 'Full-Stack', 'Internship', 'Inventory'],
    category: 'full-stack',
    github: 'https://github.com/Fikrukeb/inventory-app',
    live: null,
    highlight: false,
    status: 'Complete',
    statusColor: '#10b981',
  },
];

const filters = ['All', 'Full-Stack', 'Frontend'];

export default function Projects() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = projects.filter(p => {
    if (activeFilter === 'All') return true;
    return p.category === activeFilter.toLowerCase().replace('-', '-');
  });

  return (
    <section id="projects" className={styles.projects} ref={ref}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>Portfolio</div>
        <h2 className={styles.sectionTitle}>
          Things I&apos;ve <span className={styles.accent}>Built</span>
        </h2>
        <p className={styles.subtitle}>
          From internship deliverables to personal ventures — each project tells a story of growth.
        </p>

        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${activeFilter === f ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(f)}
              id={`filter-${f.toLowerCase()}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className={`${styles.card} ${project.highlight ? styles.cardHighlight : ''}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.1}s`,
              }}
              id={`project-${project.id}`}
            >
              {project.highlight && (
                <div className={styles.featuredBadge}>⭐ Featured</div>
              )}

              <div className={styles.cardTop}>
                <div className={styles.cardIconWrap}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                    <path d="M8 12h8M12 8v8"/>
                  </svg>
                </div>
                <div
                  className={styles.statusBadge}
                  style={{ color: project.statusColor, borderColor: `${project.statusColor}30`, background: `${project.statusColor}10` }}
                >
                  <span className={styles.statusDot} style={{ background: project.statusColor }} />
                  {project.status}
                </div>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>
              <p className={styles.cardDesc}>{project.description}</p>

              <div className={styles.tags}>
                {project.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>

              <div className={styles.cardLinks}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className={styles.cardLink} aria-label="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/>
                    </svg>
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className={`${styles.cardLink} ${styles.cardLinkLive}`} aria-label="Live Demo">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
