import styles from './page.module.css';

const project = {
  title: 'Registrar System',
  description: 'A comprehensive school registrar management system designed to streamline student enrollments, academic records, and administrative workflows. Features intuitive interfaces for students, teachers, and administrators.',
  tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'],
  features: [
    'Academic Records Management',
    'Admin Dashboard Panel',
    'Search & Filter Functions',
    'Responsive Design',
    'Data Management',
    'User Authentication'
  ],
  link: 'http://localhost/registrar_system/index.php'
};

export default function ProjectsPage() {
  return (
    <div className={styles.projects}>
      {/* Header */}
      <section className={styles.header}>
        <span className={styles.tag}>Portfolio Project</span>
        <h1 className={styles.title}>
          My <span className={styles.highlight}>Project</span>
        </h1>
        <p className={styles.subtitle}>
          A showcase of my recent web development work
        </p>
      </section>

      {/* Live Preview Section */}
      <section className={styles.previewSection}>
        <div className={styles.previewHeader}>
          <div className={styles.browserDots}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className={styles.urlBar}>
            {project.link}
          </div>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.openBtn}>
            Open in New Tab ↗
          </a>
        </div>
        <div className={styles.iframeContainer}>
          <iframe 
            src={project.link}
            title={project.title}
            className={styles.iframe}
          />
        </div>
      </section>

      {/* Project Details */}
      <section className={styles.content}>
        <div className={styles.detailsGrid}>
          {/* Left - Project Info */}
          <div className={styles.leftColumn}>
            <div className={styles.badgeCard}>
              <span>✦</span> Featured Project
            </div>
            
            <h2 className={styles.projectTitle}>{project.title}</h2>
            <p className={styles.projectDesc}>{project.description}</p>

            {/* Tech Stack */}
            <div className={styles.techStack}>
              <h3>Tech Stack Used</h3>
              <div className={styles.techGrid}>
                {project.tech.map((tech) => (
                  <span key={tech} className={styles.techItem}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className={styles.features}>
              <h3>Key Features</h3>
              <div className={styles.featureList}>
                {project.features.map((feature, index) => (
                  <div key={index} className={styles.featureItem}>
                    <span className={styles.checkIcon}>✓</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Info Cards */}
          <div className={styles.rightColumn}>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>🏫</span>
              <h4>Education Focus</h4>
              <p>Designed for school management needs</p>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>💾</span>
              <h4>MySQL Database</h4>
              <p>Secure data storage</p>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>⚙️</span>
              <h4>PHP Backend</h4>
              <p>Server-side processing</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}