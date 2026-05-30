import styles from './page.module.css';

const programmingSkills = [
  'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 
  'Web Development Basics', 'Basic Backend Development', 'Database Design & Management'
];

const designSkills = [
  'Responsive Web Design', 'Basic UI/UX Design', 'Figma'
];

const toolsSkills = [
  'Visual Studio Code', 'XAMPP', 'Windows OS'
];

const softSkills = [
  'Team Collaboration', 'Communication Skills', 'Leadership Skills'
];

export default function SkillsPage() {
  return (
    <div className={styles.skills}>
      <section className={styles.header}>
        <h1 className={styles.title}>
          My <span className={styles.highlight}>Skills</span>
        </h1>
        <p className={styles.subtitle}>
          The skills and tools I use to bring ideas to life
        </p>
      </section>

      <section className={styles.content}>
        {/* Programming & Development */}
        <div className={styles.category}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryIcon}>🖥️</span>
            <h2>Programming & Development</h2>
          </div>
          <div className={styles.skillList}>
            {programmingSkills.map((skill) => (
              <div key={skill} className={styles.skillItem}>
                <span className={styles.check}>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Web Design & UI */}
        <div className={styles.category}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryIcon}>🎨</span>
            <h2>Web Design & UI</h2>
          </div>
          <div className={styles.skillList}>
            {designSkills.map((skill) => (
              <div key={skill} className={styles.skillItem}>
                <span className={styles.check}>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Technologies */}
        <div className={styles.category}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryIcon}>🛠️</span>
            <h2>Tools & Technologies</h2>
          </div>
          <div className={styles.skillList}>
            {toolsSkills.map((skill) => (
              <div key={skill} className={styles.skillItem}>
                <span className={styles.check}>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className={styles.category}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryIcon}>🤝</span>
            <h2>Soft Skills</h2>
          </div>
          <div className={styles.skillList}>
            {softSkills.map((skill) => (
              <div key={skill} className={styles.skillItem}>
                <span className={styles.check}>✓</span>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}