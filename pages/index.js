import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Something went wrong.');
        return;
      }

      setStatus('success');
      setMessage(data.message || "You're in.");
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Try again.');
    }
  }

  return (
    <>
      <Head>
        <title>My View on the World of Tech, Macrine Jangu</title>
        <meta
          name="description"
          content="A weekly newsletter on software, AI, and building a technical career, from Macrine Jangu."
        />
      </Head>
      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.eyebrow}>Newsletter</p>
          <h1 style={styles.title}>My View on the World of Tech</h1>
          <p style={styles.sub}>
            Weekly, from the middle of building it: software, AI, and the real
            mechanics of a technical career, no hype, no filler.
          </p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              style={styles.button}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>

          {message && (
            <p
              style={{
                ...styles.message,
                color: status === 'error' ? '#E63D7D' : '#2ECC71',
              }}
            >
              {message}
            </p>
          )}

          <p style={styles.footnote}>
            No spam. Unsubscribe anytime. Also on{' '}
            <a href="https://medium.com/@macrinejangu" style={styles.link}>
              Medium
            </a>.
          </p>
        </div>
      </main>
    </>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    background:
      'radial-gradient(circle at 20% 20%, #FFE0ED 0%, transparent 45%), radial-gradient(circle at 80% 80%, #E0F6FF 0%, transparent 45%), #F8F9FC',
  },
  card: {
    maxWidth: 520,
    width: '100%',
    background: '#FFFFFF',
    borderRadius: 20,
    padding: '3rem',
    boxShadow: '0 12px 40px rgba(26,26,46,0.08)',
    border: '1.5px solid #EAEAF2',
  },
  eyebrow: {
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#FF4D8D',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '0.75rem',
  },
  title: {
    fontFamily: "'Sora', system-ui, sans-serif",
    fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
    fontWeight: 700,
    color: '#1A1A2E',
    marginBottom: '1rem',
    lineHeight: 1.2,
  },
  sub: {
    fontSize: '0.95rem',
    color: '#4A4A6A',
    lineHeight: 1.8,
    marginBottom: '2rem',
    fontWeight: 300,
  },
  form: {
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  input: {
    flex: '1 1 240px',
    padding: '0.85rem 1.1rem',
    borderRadius: 10,
    border: '1.5px solid #EAEAF2',
    fontSize: '0.9rem',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    outline: 'none',
  },
  button: {
    padding: '0.85rem 1.5rem',
    borderRadius: 10,
    border: 'none',
    background: '#FF4D8D',
    color: '#fff',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  message: {
    marginTop: '1rem',
    fontSize: '0.85rem',
    fontWeight: 500,
  },
  footnote: {
    marginTop: '2rem',
    fontSize: '0.78rem',
    color: '#8888A8',
  },
  link: {
    color: '#FF4D8D',
    fontWeight: 600,
    textDecoration: 'none',
  },
};
