import Head from 'next/head';
import Link from 'next/link';
import { getSupabase } from '../../lib/supabase';

export async function getServerSideProps({ params }) {
  const supabase = getSupabase();

  if (!supabase) {
    return { notFound: true };
  }

  const { data, error } = await supabase
    .from('posts')
    .select('slug, title, excerpt, content, published_at')
    .eq('slug', params.slug)
    .eq('published', true)
    .single();

  if (error || !data) {
    return { notFound: true };
  }

  return { props: { post: data } };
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

export default function Post({ post }) {
  const paragraphs = post.content.split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      <Head>
        <title>{post.title}, My View on the World of Tech</title>
        {post.excerpt && <meta name="description" content={post.excerpt} />}
      </Head>
      <main style={styles.main}>
        <div style={styles.wrap}>
          <Link href="/blog" style={styles.back}>
            &larr; Back to all posts
          </Link>
          <p style={styles.date}>{formatDate(post.published_at)}</p>
          <h1 style={styles.title}>{post.title}</h1>
          <div style={styles.body}>
            {paragraphs.map((para, i) => (
              <p key={i} style={styles.paragraph}>
                {para}
              </p>
            ))}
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
    background: '#F8F9FC',
  },
  wrap: {
    maxWidth: 680,
    width: '100%',
  },
  back: {
    display: 'inline-block',
    fontSize: '0.85rem',
    color: '#FF4D8D',
    fontWeight: 600,
    textDecoration: 'none',
    marginBottom: '2rem',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  date: {
    fontSize: '0.75rem',
    color: '#8888A8',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '0.75rem',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  title: {
    fontFamily: "'Sora', system-ui, sans-serif",
    fontSize: 'clamp(1.8rem, 5vw, 2.6rem)',
    fontWeight: 700,
    color: '#1A1A2E',
    marginBottom: '2rem',
    lineHeight: 1.2,
  },
  body: {
    background: '#FFFFFF',
    border: '1.5px solid #EAEAF2',
    borderRadius: 20,
    padding: '2.5rem',
  },
  paragraph: {
    fontSize: '1rem',
    color: '#4A4A6A',
    lineHeight: 1.9,
    marginBottom: '1.25rem',
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    fontWeight: 300,
  },
};
