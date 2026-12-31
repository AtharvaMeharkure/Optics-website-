import { useState, type FormEvent } from 'react';
import { CheckIcon } from '../components/Icons/Icons';
import styles from './SimplePages.module.css';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Frame Sizing & Style');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length < 10
    ) {
      setError('Please enter your name, a valid email, and a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className="wrap">
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            Reach out for frame recommendations, optical sizing guidance, or general inquiries.
          </p>
        </div>
      </div>

      <div className={`wrap ${styles.contactGrid}`}>
        <div className={styles.contactInfo}>
          <h2>Store Information (Placeholder)</h2>
          <p>
            Official store address, business phone number, operating hours, and social handles are
            intentionally left as placeholders until finalized by SHREE SHYAM OPTICS.
          </p>
          <dl className={styles.infoList}>
            <div>
              <dt>Store Address</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Phone / WhatsApp</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>To be provided</dd>
            </div>
          </dl>
        </div>

        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successBox} role="status">
              <CheckIcon />
              <h3>Inquiry Preview Saved</h3>
              <p>
                Thank you, {name}. This contact form is in demonstration mode — no message was sent
                to an external server.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
              >
                Send Another Preview
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <h2>Send a Message</h2>
              <div className={styles.field}>
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-topic">Topic</label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option>Frame Sizing &amp; Style</option>
                  <option>Eyeglasses &amp; Sunglasses</option>
                  <option>Contact Lenses Inquiry</option>
                  <option>General Feedback</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you?"
                />
              </div>
              {error && (
                <p className={styles.errorText} role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn-primary">
                Submit Inquiry (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
