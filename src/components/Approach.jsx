import styles from '../styles/Approach.module.css';

const steps = [
  { number: '01', title: 'Assess', description: 'Understand your objectives and constraints.' },
  { number: '02', title: 'Plan', description: 'Map practical steps, ownership, and milestones.' },
  { number: '03', title: 'Deliver', description: 'Share a clear action plan for the next phase.' },
];

export default function Approach() {
  return (
    <section className={styles.section} id="approach" aria-labelledby="approach-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>A CLEAR WAY FORWARD</p>
        <h2 id="approach-title">A practical approach, from start to next step.</h2>
      </div>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li className={styles.step} key={step.number}>
            <span className={styles.number}>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
