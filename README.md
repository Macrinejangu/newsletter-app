# My View on the World of Tech, newsletter signup

A small Next.js app: one landing page, one API route. Collects emails into a
real Supabase database and sends a welcome email through Resend. This is the
actual infrastructure your portfolio's static site can't provide on its own.

## What you need to create (I can't do these for you)

1. **Supabase account** (free), supabase.com. Create a new project.
2. **Resend account** (free), resend.com. Get an API key.
3. **Vercel account** (free), vercel.com. Sign in with GitHub.

## Setup, in order

### 1. Supabase: create the table

- In your Supabase project, go to SQL Editor.
- Paste the contents of `supabase/schema.sql`, click Run.
- Go to Project Settings -> API. Copy the **Project URL** and the **anon public key**.

### 2. Resend: get an API key

- Go to API Keys, create one, copy it.
- For testing, you can send from `onboarding@resend.dev` with no extra setup.
- To send from your own address later (e.g. `hello@macrinejangu.com`), you'd
  verify a domain in Resend first, that's a later step, not needed today.

### 3. Push this folder to a new GitHub repo

```
git init
git add .
git commit -m "newsletter app"
git branch -M main
git remote add origin https://github.com/macrinejangu/YOUR-NEW-REPO.git
git push -u origin main
```

### 4. Deploy to Vercel

- vercel.com -> Add New -> Project -> import the repo you just pushed.
- Before deploying, add these Environment Variables (from your .env.example):
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `RESEND_API_KEY`
  - `RESEND_FROM_EMAIL`
- Click Deploy.

You'll get a live URL like `my-view-on-tech.vercel.app`. Link to it from your
portfolio's Newsletter section.

## What this does today, and what it doesn't yet

**Does:** captures real email signups into a database you own, sends an
instant welcome email, fully live and working once deployed.

**Doesn't yet:** actually send the weekly issue itself. That's a separate
piece, when you have an issue ready to send, export the list from the
Supabase Table Editor (or I can write a small send script against the
Resend broadcast API) and send it. Worth revisiting once you've got a
few issues' worth of content and a real cadence going.

## Local development

```
npm install
cp .env.example .env.local   # then fill in your real keys
npm run dev
```

Visit `localhost:3000`.
