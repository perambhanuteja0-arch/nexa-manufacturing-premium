import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026 Nexa Manufacturing · Industrial solutions</p>
        <nav aria-label="Footer navigation">
          <a href="#privacy">Privacy</a>
          <span aria-hidden="true">•</span>
          <a href="#register">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
