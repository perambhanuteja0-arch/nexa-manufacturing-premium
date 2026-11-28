import { useState } from 'react';
import styles from '../styles/Header.module.css';

const links = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#approach', label: 'Our approach' },
  { href: '#register', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="Nexa Manufacturing home" onClick={closeMenu}>
          <img src="/assets/nexa-logo.png" alt="Nexa Manufacturing" width="184" height="47" />
        </a>
        <button
          className={styles.menuButton}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={`${styles.navigation} ${menuOpen ? styles.open : ''}`} aria-label="Primary navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className={styles.navCta} href="#register" onClick={closeMenu}>Get in touch</a>
        </nav>
      </div>
    </header>
  );
}
