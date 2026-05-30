import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.about}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.tag}>About Me</span>
          <h1 className={styles.title}>
            The story behind <span className={styles.highlight}>the developer</span>
          </h1>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.bio}>
          <div className={styles.bioCard}>
            <h2>Who I Am</h2>
            <p>
              I am Chenelle Mae D. Agustin, 20 years old. I am currently a 2nd year BSIT student 
              at Pamantasan ng Lungsod ng San Pablo, major in Web and Game Development. 
            </p>
             <p>
              I started learning and creating web dsigns when i was in senior high, because i am an ICT student.
              My interest in technology began from curiosity about how websites are made, and it has grown 
              into a passion for improving my skills through practice and school projects.
            </p>
          </div>

          <div className={styles.bioCard}>
            <h2>What I Do</h2>
            <ul className={styles.services}>
              <li>🚀 Web Development</li>
              <li>🎨 Simple UI Design</li>
              <li>🔧 Basic Backend Development (PHP/MySQL)</li>
              <li>🧩 Building School projects/System</li>
            </ul>
          </div>
        </div>

        <div className={styles.interests}>
          <h2>Beyond Coding</h2>
          <div className={styles.interestGrid}>
            <div className={styles.interestCard}>📚 Watching Movies</div>
            <div className={styles.interestCard}>🏔️ Nature Trips</div>
            <div className={styles.interestCard}>📸 Photography</div>
            <div className={styles.interestCard}>🎮 Gaming</div>
            <div className={styles.interestCard}>🍳 Cooking</div>
            <div className={styles.interestCard}>✈️ Travel</div>
          </div>
        </div>
      </section>
    </div>
  );
}