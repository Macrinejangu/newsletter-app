import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body || {};

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel project settings.');
    return res.status(500).json({ error: 'Signup isn\'t configured yet. Try again shortly.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error: dbError } = await supabase
    .from('subscribers')
    .insert([{ email: cleanEmail, source: 'portfolio' }]);

  if (dbError) {
    // Unique violation = already subscribed, treat as success, not an error.
    if (dbError.code === '23505') {
      return res.status(200).json({ message: "You're already on the list." });
    }
    console.error('Supabase insert error:', dbError);
    return res.status(500).json({ error: 'Something went wrong. Try again in a moment.' });
  }

  if (process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL,
        to: cleanEmail,
        subject: "You're in, My View on the World of Tech",
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1A1A2E">
            <h2 style="color:#1A3A8F;margin-bottom:8px">Welcome.</h2>
            <p style="line-height:1.6">
              You're subscribed to <strong>My View on the World of Tech</strong>,
              Macrine Jangu's weekly take on software, AI, and the real mechanics
              of building a technical career.
            </p>
            <p style="line-height:1.6">First issue lands soon. Glad you're here.</p>
          </div>
        `,
      });
    } catch (emailError) {
      // Don't fail the signup just because the welcome email had an issue,
      // the subscriber is already saved in the database.
      console.error('Resend send error:', emailError);
    }
  }

  return res.status(200).json({ message: 'Subscribed. Check your inbox.' });
}
