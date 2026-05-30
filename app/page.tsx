import Link from 'next/link';
import styles from './page.module.css';


export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Open for opportunities
          </div>
          
          <h1 className={styles.title}>
            Portfolio <span className={styles.highlight}>Project</span> 
          </h1>
          
          <p className={styles.subtitle}>
            I'm Chenelle Mae Agustin, a BSIT-2D student passionate about creating innovative web solutions.
          </p>
          
          <div className={styles.heroButtons}>
            <Link href="/projects" className="btn btn-primary">
              View My Works →
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className={styles.bentoSection}>
        <h2 className="section-title">What I Do</h2>
        
        <div className="bento-grid">
          {/* Main Large Card */}
          <div className={styles.bentoLarge}>
            <div className={styles.cardIcon}>🚀</div>
            <h3>Web Development</h3>
            <p>Creating responsive and user-friendly web applications.</p>
            <div className={styles.techStack}>
              <span>React</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>TypeScript</span>
               <span>HTML/CSS</span>
            </div>
          </div>

          {/* CTA Card */}
          <div className={styles.bentoCTA}>
            <h3>Reach me anytime</h3>
            <p>For more Information.</p>
            <Link href="/contact" className="btn btn-primary">
              Contact Me
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className={styles.quickLinks}>
        
      
  
      </section>
    </div>
  );
}