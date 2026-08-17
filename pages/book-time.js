import Head from 'next/head';
import Link from 'next/link';

const BOOKING_LINK = process.env.NEXT_PUBLIC_CALCOM_60MIN || 'https://cal.com/macrine-jangu/60min';

export default function BookTime() {
  return (
    <>
      <Head>
        <title>Pick Your Time, Macrine Jangu</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="bg-cream min-h-screen flex items-center justify-center px-6">
        <div className="max-w-[520px] w-full bg-white border-2 border-mint-border rounded-[32px] shadow-clay p-8 md:p-10 flex flex-col gap-5 items-start">
          <div className="bg-mint-bg border border-mint-border flex items-start px-4 py-2.5 rounded-full">
            <p className="font-display font-extrabold text-ink text-[13px]">✓ Payment received</p>
          </div>
          <h1 className="font-display font-extrabold text-ink text-[28px] md:text-[32px] leading-[1.15]">
            You&apos;re confirmed. Now pick a time.
          </h1>
          <p className="font-body text-ink-soft text-[15px] leading-[1.6]">
            Your session is paid for, last step is choosing a slot on the calendar. You&apos;ll get
            a calendar invite with the video call link right after you book.
          </p>
          <a
            href={BOOKING_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] px-6 py-4 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]"
          >
            Choose Your Time →
          </a>
          <p className="font-body text-ink-soft text-[13px]">
            Booked the wrong thing, or something not adding up? Email{' '}
            <a href="mailto:macrinejangu@gmail.com" className="underline font-semibold text-ink">
              macrinejangu@gmail.com
            </a>{' '}
            and I&apos;ll sort it.
          </p>
          <Link href="/consulting" className="font-body text-ink-soft text-[13px] hover:text-ink transition-colors">
            ← Back to consulting page
          </Link>
        </div>
      </div>
    </>
  );
}
