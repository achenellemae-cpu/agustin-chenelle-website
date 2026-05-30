import styles from './page.module.css';

const education = [
  {
    level: 'College',
    school: 'Pamantasan ng Lungsod ng San Pablo',
    year: '2024 - 2026',
    icon: '🎓',
    desc: 'Pursuing Bachelor of Science in Information Technology'
  },
  {
    level: 'Senior High School',
    school: 'Asian Institute of Technology and Education',
    year: '2022 - 2024',
    icon: '🏫',
    desc: 'STEM Strand - Science, Technology, Engineering, and Mathematics'
  },
  {
    level: 'High School',
    school: 'Recto Memorial National High School',
    year: '2018 - 2022',
    icon: '📚',
    desc: 'Secondary Education'
  },
  {
    level: 'Elementary',
    school: 'Bula Elementary School',
    year: '2011 - 2018',
    icon: '📖',
    desc: 'Primary Education'
  },
];

export default function EducationPage() {
  return (
    <div className={styles.education}>
      <section className={styles.header}>
        <span className={styles.tag}>My Journey</span>
        <h1 className={styles.title}>
          <span className={styles.highlight}>Education</span>
        </h1>
        <p className={styles.subtitle}>
          My academic background
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.timeline}>
          {education.map((item, index) => (
            <div key={index} className={styles.timelineItem}>
              {/* Timeline Line */}
              <div className={styles.timelineLine}>
                <div className={styles.timelineDot}>
                  <span>{item.icon}</span>
                </div>
                {index !== education.length - 1 && <div className={styles.line}></div>}
              </div>

              {/* Content */}
              <div className={styles.timelineContent}>
                <div className={styles.yearBadge}>{item.year}</div>
                <h3 className={styles.level}>{item.level}</h3>
                <h4 className={styles.school}>{item.school}</h4>
                <p className={styles.desc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Cards */}
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>📅</span>
            <div>
              <h4>15 Years</h4>
              <p>of Education</p>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>🏫</span>
            <div>
              <h4>4 Schools</h4>
              <p>Completed</p>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <span className={styles.summaryIcon}>📖</span>
            <div>
              <h4>Current</h4>
              <p>College Student</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}