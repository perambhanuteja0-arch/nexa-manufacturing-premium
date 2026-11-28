import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className={styles.kicker}>MODERN MANUFACTURING <span aria-hidden="true">•</span> INDIA</p>
        <h1 id="hero-title">Build smarter.<br />Move forward.</h1>
        <p className={styles.description}>Practical manufacturing solutions for teams ready to plan production, improve workflows, and take the next step.</p>
      </div>
      <div className={styles.visual}>
        <figure className={styles.sideImage}>
          <img src="/assets/production-floor.jpg" alt="Engineering drawings and components laid out for planning" width="1000" height="667" />
        </figure>
        <figure className={styles.mainImage}>
          <img src="/assets/manufacturing-team.jpg" alt="A manufacturing engineer working at equipment on a production line" width="1200" height="800" fetchpriority="high" />
        </figure>
        <figure className={styles.sideImage}>
          <img src="/assets/engineering-detail.jpg" alt="A design engineer reviewing a technical drawing on screen" width="1000" height="667" />
        </figure>
        <div className={styles.infoCard}>
          <span>OUR APPROACH</span>
          <p>A practical approach, from start to next step.</p>
          <ol aria-label="Our approach">
            <li>Assess</li>
            <li>Plan</li>
            <li>Deliver</li>
          </ol>
        </div>
      </div>
      <div className={styles.actions}>
        <a className={styles.primaryButton} href="#register">Request a consultation</a>
        <a className={styles.secondaryButton} href="#capabilities">Explore capabilities</a>
      </div>
      <ul className={styles.proofPoints} aria-label="Our commitments">
        <li>PROCESS-FIRST</li>
        <li>RESPONSIVE PARTNERSHIP</li>
        <li>CLEAR NEXT STEPS</li>
      </ul>
    </section>
  );
}
