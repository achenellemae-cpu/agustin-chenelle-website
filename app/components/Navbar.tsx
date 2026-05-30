'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Resume', path: '/resume' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Hobbies', path: '/hobbies' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>My</span>
          <span className={styles.logoAccent}>Portfolio</span>
        </Link>

        <div className={styles.navWrapper}>
          <div className={styles.navContainer}>
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path} 
                className={styles.navBox}
              >
                <span className={styles.navText}>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <button 
          className={styles.menuToggle} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path} 
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;