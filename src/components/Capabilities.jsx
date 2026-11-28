import styles from '../styles/Capabilities.module.css';

const capabilities = [
  { title: 'Production planning', description: 'Map the right sequence for each project.' },
  { title: 'Workflow improvement', description: 'Spot friction and simplify handoffs.' },
  { title: 'Engineering support', description: 'Turn requirements into practical actions.' },
];

export default function Capabilities() {
  return (
    <section className={styles.section} id="capabilities" aria-labelledby="capabilities-title">
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>WHAT WE HELP WITH</p>
          <h2 id="capabilities-title" className={styles.desktopTitle}>Capabilities that fit the work</h2>
          <h2 className={styles.mobileTitle}>What we help with</h2>
        </div>
      </div>
      <div className={styles.cards}>
        {capabilities.map((item, index) => (
          <article className={styles.card} key={item.title}>
            <span className={styles.icon} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
