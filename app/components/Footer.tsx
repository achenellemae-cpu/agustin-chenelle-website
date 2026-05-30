import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <span className={styles.logoIcon}>◈</span>
            <span>MyPortfolio</span>
          </div>
          <p className={styles.tagline}>Developing simple web projects.</p>
        </div>

        <div className={styles.copyright}>
          © {currentYear} All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;