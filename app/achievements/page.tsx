import styles from './page.module.css';

const achievements = [
  { title: '🥇 With High Honors', issuer: 'SHS-AITE', year: '2022, 2024', desc: 'Average of 96.8' },
  { title: '🏆 Best in Web Programming', issuer: 'SHS-AITE', year: '2024', desc: 'ICT' },
  { title: '📜 Leadership Award', issuer: 'Class president of', year: '2022-2024', desc: 'Group projects and Presentations' },
  { title: '🎓 Best in Social Sciences', issuer: 'SHS-AITE', year: '2022-2024', desc: 'outstanding performance' },
];

export default function AchievementsPage() {
  return (
    <div className={styles.achievements}>
      <section className={styles.header}>
        <span className={styles.tag}>Recognition</span>
        <h1 className={styles.title}>
          Achievements & <span className={styles.highlight}>Awards</span>
        </h1>
      </section>

      <section className={styles.content}>
        <div className={styles.grid}>
          {achievements.map((item, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.icon}>{item.title.split(' ')[0]}</span>
              <h3>{item.title.split(' ').slice(1).join(' ')}</h3>
              <p className={styles.issuer}>{item.issuer}</p>
              <p className={styles.year}>{item.year}</p>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}