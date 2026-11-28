import { useState } from 'react';
import styles from '../styles/RegistrationForm.module.css';

const initialValues = {
  name: '',
  email: '',
  organization: '',
  focusArea: '',
  consent: false,
};

const focusOptions = [
  { value: 'production-planning', label: 'Production planning' },
  { value: 'workflow-improvement', label: 'Workflow improvement' },
  { value: 'engineering-support', label: 'Engineering support' },
];

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Enter your full name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid work email address.';
  if (values.organization.trim().length > 120) errors.organization = 'Organization must be 120 characters or fewer.';
  if (!values.focusArea) errors.focusArea = 'Select a focus area.';
  if (!values.consent) errors.consent = 'Please agree to be contacted about this enquiry.';
  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ type: 'error', message: 'Please review the highlighted fields.' });
      const firstInvalid = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your enquiry…' });
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, name: values.name.trim(), email: values.email.trim(), organization: values.organization.trim() }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || 'REQUEST_FAILED');
      setStatus({ type: 'success', message: 'Thanks. Your enquiry was received by the local registration endpoint.' });
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus({ type: 'error', message: 'We could not process the enquiry. Please review the form and try again.' });
    }
  }

  return (
    <section className={styles.section} id="register" aria-labelledby="registration-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>START A CONVERSATION</p>
        <h2 id="registration-title">Let’s talk about your project</h2>
        <p>Share your details and preferred focus. We will review your enquiry.</p>
      </div>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" value={values.name} onChange={updateField} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} required />
            {errors.name && <p className={styles.fieldError} id="name-error">{errors.name}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="email">Work email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="name@company.com" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} required />
            {errors.email && <p className={styles.fieldError} id="email-error">{errors.email}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="organization">Organization <span>(optional)</span></label>
            <input id="organization" name="organization" type="text" autoComplete="organization" placeholder="Company or organization" value={values.organization} onChange={updateField} aria-invalid={Boolean(errors.organization)} aria-describedby={errors.organization ? 'organization-error' : undefined} />
            {errors.organization && <p className={styles.fieldError} id="organization-error">{errors.organization}</p>}
          </div>
          <div className={styles.field}>
            <label htmlFor="focusArea">Focus area</label>
            <select id="focusArea" name="focusArea" value={values.focusArea} onChange={updateField} aria-invalid={Boolean(errors.focusArea)} aria-describedby={errors.focusArea ? 'focusArea-error' : undefined} required>
              <option value="" disabled>Select an area</option>
              {focusOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
            </select>
            {errors.focusArea && <p className={styles.fieldError} id="focusArea-error">{errors.focusArea}</p>}
          </div>
        </div>
        <div className={styles.consentBlock}>
          <label className={styles.consent} htmlFor="consent">
            <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={updateField} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} required />
            <span>I agree to be contacted about this enquiry.</span>
          </label>
          {errors.consent && <p className={styles.fieldError} id="consent-error">{errors.consent}</p>}
        </div>
        <button className={styles.submit} type="submit" disabled={status.type === 'loading'}>
          {status.type === 'loading' ? 'Sending…' : 'Send enquiry'}
        </button>
        <p className={`${styles.status} ${status.type === 'success' ? styles.success : ''} ${status.type === 'error' ? styles.error : ''}`} role="status" aria-live="polite">{status.message}</p>
        <p className={styles.privacy} id="privacy">Contact details entered in this form are used to respond to this enquiry. The supplied local API validates requests and returns an acknowledgement; it does not store personal data.</p>
      </form>
    </section>
  );
}
