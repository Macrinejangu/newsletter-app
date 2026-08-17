import { testimonialQuotes, speakingTopics, creativeSamples } from '../lib/portfolioData';

export function Testimonials() {
  return (
    <section id="testimonials" className="flex flex-col gap-10 md:gap-14 items-start px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="flex flex-col gap-3 items-center w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">Reviews</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[28px] md:text-[40px] text-center max-w-2xl">
          Kind Words, what people say when I&apos;m not in the room.
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="bg-peach-bg border-2 border-peach-border flex flex-col gap-5 items-start p-7 rounded-[28px] shadow-clay">
          {testimonialQuotes.map((t, i) => (
            <div key={i} className={`w-full ${i !== testimonialQuotes.length - 1 ? 'pb-5 border-b border-peach-border' : ''}`}>
              <p className="font-body leading-[1.6] text-ink text-[16px] md:text-[17px] mb-2">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-body text-ink-soft text-[13px] uppercase tracking-wide">{t.ctx}</p>
            </div>
          ))}
          <div className="pt-3 border-t border-peach-border w-full">
            <p className="font-display font-extrabold text-ink text-[18px]">Nick Menke</p>
            <p className="font-body text-ink-soft text-[14px]">CEO, Ascend Growth Partners</p>
          </div>
        </div>
        <div className="bg-sky-bg border-2 border-sky-border flex flex-col gap-5 items-start p-7 rounded-[28px] shadow-clay self-start">
          <p className="font-body leading-[1.6] text-ink text-[16px] md:text-[17px]">&ldquo;You&apos;re definitely a great leader — super proud to work under you.&rdquo;</p>
          <div className="pt-3 border-t border-sky-border w-full">
            <p className="font-display font-extrabold text-ink text-[18px]">Teammate</p>
            <p className="font-body text-ink-soft text-[14px]">Ascend Growth Partners</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveDemo() {
  return (
    <section id="demo" className="bg-sky-bg border-2 border-sky-border flex flex-col md:flex-row gap-8 items-center px-6 md:px-[80px] py-12 md:py-16 mx-4 md:mx-[80px] rounded-[36px] md:rounded-[48px] shadow-clay">
      <div className="flex-1 flex flex-col gap-4 items-start">
        <p className="font-body font-bold text-[#3477a8] text-[14px] uppercase">Live Demo</p>
        <h3 className="font-display font-extrabold text-ink text-[24px] md:text-[30px]">CRM Activity Dashboard</h3>
        <p className="font-body text-ink-soft text-[16px] md:text-[17px] leading-[1.6]">
          Internal analytics dashboard built with FastAPI, React, and PostgreSQL. This is the same build as the case study above, deployed and clickable right now.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a href="https://macrinejangu.github.io/CRM-Dashboard/" target="_blank" rel="noopener noreferrer" className="bg-white px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]">View Live →</a>
          <a href="https://github.com/macrinejangu/CRM-Dashboard" target="_blank" rel="noopener noreferrer" className="bg-white/60 px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]">View Code →</a>
        </div>
      </div>
      <div className="w-full md:w-[200px] h-[140px] flex items-center justify-center text-5xl shrink-0">📊</div>
    </section>
  );
}

export function Speaking() {
  return (
    <section id="speaking" className="flex flex-col gap-10 items-start px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="flex flex-col gap-3 items-start w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">Speaking &amp; Moderating</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[28px] md:text-[36px]">Open to speaking and moderating.</h2>
        <p className="font-body text-ink-soft text-[17px] max-w-2xl leading-[1.6]">
          Eight years across communications, operations, and now software, plus a year running technical operations and CRM architecture end to end. I bring a systems thinker&apos;s lens to conversations about career change, AI adoption, and what actually makes technical teams work.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
        {speakingTopics.map((t) => (
          <div key={t.title} className="bg-white border border-cream flex flex-col gap-2 items-start p-5 rounded-3xl shadow-clay h-full">
            <p className="font-body font-bold text-[#c06043] text-[13px] uppercase">{t.cat}</p>
            <p className="font-display font-bold text-ink text-[17px]">{t.title}</p>
            <p className="font-body text-ink-soft text-[15px] leading-[1.5]">{t.desc}</p>
          </div>
        ))}
      </div>
      <a href="#contact" className="bg-gradient-to-r from-[#fadce5] to-[#fcded2] px-7 py-3.5 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]">Invite me to speak →</a>
    </section>
  );
}

export function Creative() {
  return (
    <section id="creative" className="flex flex-col gap-8 items-start px-6 md:px-[120px] py-12 md:py-16">
      <div className="flex flex-col gap-2 items-start w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[13px] uppercase">Also worth a look</p>
        </div>
        <h2 className="font-display font-bold text-ink text-[22px] md:text-[26px]">Creative &amp; Editorial Work</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {creativeSamples.map((c) => (
          <div key={c.title} className="bg-white border border-cream flex flex-col gap-1.5 items-start p-4 rounded-2xl shadow-clay-sm">
            <p className="font-body font-bold text-ink-soft text-[12px] uppercase">{c.cat}</p>
            <p className="font-display font-bold text-ink text-[15px] leading-[1.3]">{c.title}</p>
            <p className="font-body text-ink-soft text-[14px] leading-[1.4]">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section id="newsletter" className="flex flex-col md:flex-row gap-8 items-center px-6 md:px-[80px] py-12 md:py-16 mx-4 md:mx-[80px] bg-lav-bg border-2 border-lav-border rounded-[36px] md:rounded-[48px] shadow-clay">
      <div className="flex-1 flex flex-col gap-4 items-start">
        <p className="font-body font-bold text-[#6b4ea8] text-[13px] uppercase">Newsletter</p>
        <h3 className="font-display font-extrabold text-ink text-[26px] md:text-[32px]">My View on the World of Tech</h3>
        <p className="font-body text-ink-soft text-[15px] md:text-[16px] leading-[1.6]">
          Weekly, from the middle of building it: software, AI, and the real mechanics of a technical career. No hype, no filler.
        </p>
        <a href="/blog" className="bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] px-8 py-4 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[16px]">
          Subscribe →
        </a>
      </div>
      <div className="w-full md:w-[160px] h-[120px] flex items-center justify-center text-5xl shrink-0">✉️</div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="flex flex-col items-start px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="bg-white flex flex-col gap-8 items-center p-8 md:p-16 rounded-[36px] md:rounded-[48px] shadow-clay w-full">
        <div className="flex flex-col gap-4 items-center w-full">
          <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
            <p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">Get In Touch</p>
          </div>
          <h2 className="font-display font-extrabold text-ink text-[32px] md:text-[48px] text-center">Let&apos;s talk</h2>
          <p className="font-body leading-[1.6] text-ink-soft text-[17px] md:text-[18px] text-center max-w-xl">
            Have a project, a role, or just want to connect? I&apos;m based in Nairobi, Kenya and remote-ready. Reach me at macrinejangu@gmail.com or find me on GitHub, Medium, and LinkedIn.
          </p>
        </div>
        <div className="flex gap-4 items-center flex-wrap justify-center">
          <a href="mailto:macrinejangu@gmail.com" className="bg-gradient-to-r from-[#fadce5] to-[#fcded2] px-8 py-[18px] rounded-full shadow-clay font-display font-extrabold text-ink text-[18px]">
            macrinejangu@gmail.com 📩
          </a>
          <a href="https://github.com/macrinejangu" target="_blank" rel="noopener noreferrer" className="bg-cream px-7 py-4 rounded-full shadow-clay font-body font-bold text-ink text-[18px]">
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-white flex flex-col items-start px-6 md:px-[120px] py-10 rounded-t-[36px] md:rounded-t-[48px] shadow-clay">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between w-full">
        <div className="flex gap-2 items-center">
          <span className="w-4 h-4 rounded-lg bg-gradient-to-r from-[#fadce5] to-[#e5dcf9]" />
          <p className="font-display font-extrabold text-ink text-[18px]">Macrine Jangu</p>
        </div>
        <p className="font-body text-ink-soft text-[15px] md:text-[16px]">© 2026 Macrine Jangu, built for the work ahead.</p>
        <div className="flex gap-3 items-center">
          <a href="https://github.com/macrinejangu" target="_blank" rel="noopener noreferrer" className="bg-lav-border flex items-center justify-center rounded-2xl w-8 h-8 shadow-clay-inset text-sm">gh</a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="bg-sky-border flex items-center justify-center rounded-2xl w-8 h-8 shadow-clay-inset text-sm">in</a>
          <a href="https://medium.com/@macrinejangu" target="_blank" rel="noopener noreferrer" className="bg-peach-border flex items-center justify-center rounded-2xl w-8 h-8 shadow-clay-inset text-sm">md</a>
        </div>
      </div>
    </footer>
  );
}
