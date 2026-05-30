import ContactForm from '../components/ContactForm';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <div className={styles.contact}>
      <section className={styles.header}>
        <span className={styles.tag}>Get in Touch</span>
        <h1 className={styles.title}>
          Let's <span className={styles.highlight}>connect</span>
        </h1>
        <p className={styles.subtitle}>
          Whether you have questions, feedback, or opportunities to share, I'd be happy to hear from you.!
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.info}>
          <div className={styles.infoCard}>
            <span className={styles.icon}>📧</span>
            <h3>Email</h3>
            <p>achenellemae@gmail.com</p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.icon}>📱</span>
            <h3>Phone</h3>
            <p>09289372272</p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.icon}>📍</span>
            <h3>Location</h3>
            <p>Tiaong, Quezon</p>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.icon}>💬</span>
            <h3>Social</h3>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com/chenellemae.agustin">Facebook</a>
              <a href="https://www.instagram.com/chenieeyaaaa">Instagram</a>

            </div>
          </div>
        </div>

        <div className={styles.formSection}>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}