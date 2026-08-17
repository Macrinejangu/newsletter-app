import Head from 'next/head';
import Link from 'next/link';

const PAYMENT_LINK = process.env.NEXT_PUBLIC_INTASEND_PAYMENT_LINK || 'https://pay.intasend.com/YOUR-LINK';
const DISCOVERY_LINK = process.env.NEXT_PUBLIC_CALCOM_30MIN || 'https://cal.com/macrine-jangu/30min';

// Flip to true once IntaSend KYC is approved and PAYMENT_LINK above
// is a real link. That's the only change needed to turn paid
// booking back on.
const PAID_BOOKING_ENABLED = false;

export default function Consulting() {
  return (
    <>
      <Head>
        <title>Consulting, Macrine Jangu</title>
        <meta
          name="description"
          content="1:1 consultation on growth, marketing, and operational scalability with Macrine Jangu."
        />
      </Head>
      <div className="bg-cream min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] py-10 md:py-16">
          <Link href="/" className="font-body font-semibold text-ink-soft text-[15px] hover:text-ink transition-colors">
            ← Back to portfolio
          </Link>

          <div className="mt-8 md:mt-12 flex flex-col gap-4 items-start max-w-3xl">
            <div className="bg-peach-bg border-2 border-peach-border flex items-start px-4 py-2.5 rounded-full shadow-clay-sm">
              <p className="font-display font-extrabold text-ink text-[14px]">1:1 Consulting</p>
            </div>
            <h1 className="font-display font-extrabold leading-[1.1] text-ink text-[36px] md:text-[52px]">
              An hour to get unstuck on growth or operations.
            </h1>
            <p className="font-body leading-[1.6] text-ink-soft text-[17px] md:text-[18px]">
              Bring a specific problem: a growth channel that's stalled, a CRM or ops process
              that's breaking as you scale, a campaign that isn't converting. Not sure it's a fit
              yet? Start with a free call. Ready to dig in? Book the full session.
            </p>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-2 border-sky-border rounded-[32px] shadow-clay p-8 flex flex-col gap-5 items-start">
              <div>
                <p className="font-body font-bold text-[#3477a8] text-[13px] uppercase mb-1">Step 1, optional</p>
                <p className="font-display font-extrabold text-ink text-[32px]">Free</p>
                <p className="font-body text-ink-soft text-[14px]">Discovery Call, 30 minutes</p>
              </div>
              <p className="font-body text-ink-soft text-[15px] leading-[1.6]">
                A no-cost call to talk through what you're dealing with and figure out together
                whether a full consultation makes sense. You'll leave with a clearer read on the
                problem either way.
              </p>
              <a
                href={DISCOVERY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-sky-bg border-2 border-sky-border px-6 py-4 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]"
              >
                Book Discovery Call →
              </a>
            </div>

            <div className="bg-white border-2 border-lav-border rounded-[32px] shadow-clay p-8 flex flex-col gap-5 items-start">
              <div>
                <p className="font-body font-bold text-[#6b4ea8] text-[13px] uppercase mb-1">Step 2, or start here</p>
                <p className="font-display font-extrabold text-ink text-[32px]">$100</p>
                <p className="font-body text-ink-soft text-[14px]">Strategy Consultation, 60 minutes</p>
              </div>
              <ul className="flex flex-col gap-2 w-full">
                {['1:1 video call', 'Prep based on what you share at booking', 'Follow-up notes after the call'].map((f) => (
                  <li key={f} className="flex items-center gap-2 font-body text-ink text-[14px]">
                    <span className="text-green-600">✓</span> {f}
                  </li>
                ))}
              </ul>
              {PAID_BOOKING_ENABLED ? (
                <>
                  <a
                    href={PAYMENT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] px-6 py-4 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]"
                  >
                    Book Your Session →
                  </a>
                  <p className="font-body text-ink-soft text-[12px]">
                    Pay first via secure checkout, then pick your time. Both steps take under two minutes.
                  </p>
                </>
              ) : (
                <>
                  <a
                    href={DISCOVERY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-cream border-2 border-lav-border px-6 py-4 rounded-full font-display font-extrabold text-ink-soft text-[16px]"
                  >
                    Coming Soon, Book a Free Call →
                  </a>
                  <p className="font-body text-ink-soft text-[12px]">
                    Paid booking is finishing setup. In the meantime, grab a free discovery call and we'll go from there.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="mt-10 bg-white border border-cream rounded-3xl shadow-clay p-6 max-w-3xl">
            <p className="font-display font-bold text-ink text-[18px] mb-3">What's covered, in either call</p>
            <ul className="flex flex-col gap-2">
              <li className="font-body text-ink-soft text-[15px] leading-[1.6]">
                <span className="font-semibold text-ink">Growth &amp; Marketing</span>, campaign strategy, CRM architecture, outbound systems, content strategy.
              </li>
              <li className="font-body text-ink-soft text-[15px] leading-[1.6]">
                <span className="font-semibold text-ink">Operational Scalability</span>, workflow automation, process design, tooling decisions as you grow.
              </li>
            </ul>
            <p className="font-body text-ink-soft text-[13px] mt-4">
              Tell me which one applies (or both) when you book, so I can prep with your specific situation in mind.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
