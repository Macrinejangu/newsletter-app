import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { getSupabase } from '../../lib/supabase';

export async function getServerSideProps() {
  const supabase = getSupabase();

  if (!supabase) {
    return { props: { posts: [] } };
  }

  const { data, error } = await supabase
    .from('posts')
    .select('slug, title, excerpt, published_at')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error fetching posts:', error);
    return { props: { posts: [] } };
  }

  return { props: { posts: data || [] } };
}

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function Home({ posts }) {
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
        <div style={styles.wrap}>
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

          <div style={styles.postsSection}>
            <p style={styles.postsHeading}>Latest posts</p>
            {posts.length === 0 ? (
              <p style={styles.emptyState}>
                Nothing published yet, check back soon.
              </p>
            ) : (
              <div style={styles.postsList}>
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/posts/${post.slug}`}
                    style={styles.postCard}
                  >
                    <p style={styles.postDate}>{formatDate(post.published_at)}</p>
                    <p style={styles.postTitle}>{post.title}</p>
                    {post.excerpt && (
                      <p style={styles.postExcerpt}>{post.excerpt}</p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

const styles = {
  main: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    padding: '3rem 2rem',
    background:
      'radial-gradient(circle at 20% 20%, #FFE0ED 0%, transparent 45%), radial-gradient(circle at 80% 80%, #E0F6FF 0%, transparent 45%), #F8F9FC',
  },
  wrap: {
    maxWidth: 640,
    width: '100%',
  },
  card: {
    background: '#FFFFFF',
    borderRadius: 20,
    padding: '3rem',
    boxShadow: '0 12px 40px rgba(26,26,46,0.08)',
    border: '1.5px solid #EAEAF2',
    marginBottom: '3rem',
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
  postsSection: {
    padding: '0 0.5rem',
  },
  postsHeading: {
    fontFamily: "'Sora', system-ui, sans-serif",
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#1A1A2E',
    marginBottom: '1.25rem',
  },
  emptyState: {
    fontSize: '0.9rem',
    color: '#8888A8',
  },
  postsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  postCard: {
    display: 'block',
    background: '#FFFFFF',
    border: '1.5px solid #EAEAF2',
    borderRadius: 14,
    padding: '1.5rem',
    textDecoration: 'none',
  },
  postDate: {
    fontSize: '0.72rem',
    color: '#8888A8',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: '0.4rem',
  },
  postTitle: {
    fontFamily: "'Sora', system-ui, sans-serif",
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#1A1A2E',
    marginBottom: '0.4rem',
  },
  postExcerpt: {
    fontSize: '0.88rem',
    color: '#4A4A6A',
    lineHeight: 1.6,
  },
};
