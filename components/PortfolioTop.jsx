import { useState, useEffect } from 'react';
import Image from 'next/image';

export function Nav() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {}
  }

  const links = [
    ['About', '#about'], ['Experience', '#experience'], ['Work', '#work'],
    ['Kind Words', '#testimonials'], ['Speaking', '#speaking'], ['Consulting', '/consulting'], ['Contact', '#contact'],
  ];
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between max-w-[1560px] mx-auto px-6 md:px-[120px] py-4 md:py-8 bg-cream/90 backdrop-blur">
      <a href="#top" className="bg-white flex gap-2.5 items-center px-4 py-2.5 rounded-full shadow-clay shrink-0">
        <span className="w-6 h-6 rounded-xl bg-gradient-to-r from-[#fadce5] to-[#e5dcf9]" />
        <span className="font-display font-extrabold text-ink text-[18px] whitespace-nowrap">Macrine Jangu</span>
      </a>
      <ul className="hidden lg:flex bg-white font-body font-semibold gap-7 items-center px-6 py-2.5 rounded-full shadow-clay text-ink-soft text-[15px] whitespace-nowrap">
        {links.map(([label, href]) => (
          <li key={href}><a href={href} className="hover:text-ink transition-colors">{label}</a></li>
        ))}
      </ul>
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
          className="flex items-center justify-center w-11 h-11 bg-white rounded-full shadow-clay-sm text-[15px]"
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        <a href="#contact" className="hidden md:flex bg-white border-2 border-lav-border items-center px-6 py-3 rounded-full shadow-clay font-display font-extrabold text-ink text-[15px] whitespace-nowrap">
          Get in Touch 👋
        </a>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="lg:hidden flex flex-col justify-center gap-1.5 w-9 h-9 bg-white rounded-full shadow-clay-sm shrink-0">
          <span className={`block h-0.5 mx-auto bg-ink transition-all ${open ? 'w-4 translate-y-2 rotate-45' : 'w-4'}`} />
          <span className={`block h-0.5 mx-auto w-4 bg-ink transition-all ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`block h-0.5 mx-auto bg-ink transition-all ${open ? 'w-4 -translate-y-2 -rotate-45' : 'w-4'}`} />
        </button>
      </div>
      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-clay mx-4 mt-2 rounded-3xl p-4 flex flex-col gap-1">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="font-body font-medium text-ink py-3 px-2 border-b border-cream last:border-none">{label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="font-display font-extrabold text-ink py-3 px-2">Get in Touch 👋</a>
        </div>
      )}
    </nav>
  );
}

export function Hero() {
  return (
    <section id="top" className="flex flex-col md:flex-row gap-10 md:gap-20 items-center max-w-[1560px] mx-auto px-6 md:px-[120px] pt-6 md:pt-10 pb-16 md:pb-20">
      <div className="flex flex-1 flex-col gap-8 items-start w-full">
        <div className="flex flex-col gap-4 items-start w-full">
          <div className="bg-peach-bg border-2 border-peach-border flex items-start px-4 py-2.5 rounded-full shadow-clay-sm">
            <p className="font-display font-extrabold text-ink text-[15px] md:text-[15px] whitespace-nowrap">✨ Software Engineer · AI &amp; Automation</p>
          </div>
          <h1 className="font-display font-extrabold leading-[1.05] text-ink text-[36px] md:text-[52px] w-full">
            Most engineers build. I build and explain.
          </h1>
          <p className="font-body leading-[1.6] text-ink-soft text-[16px] md:text-[18px] w-full">
            Hi, I&apos;m Macrine! Most software engineers can build. Fewer can walk a non-technical team through what they built and why it matters. I do both, because I spent years doing the second one professionally before I learned the first.
          </p>
        </div>
        <div className="flex gap-4 items-center flex-wrap">
          <a href="#work" className="bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] flex items-start px-8 py-[18px] rounded-full shadow-clay font-display font-extrabold text-ink text-[16px] whitespace-nowrap">
            View my work
          </a>
          <a href="#contact" className="bg-white flex items-start px-6 py-4 rounded-full shadow-clay font-body font-bold text-ink text-[16px] whitespace-nowrap">
            Get in touch
          </a>
        </div>
      </div>
      <div className="bg-white flex flex-col items-center justify-center p-5 md:p-6 rounded-[36px] md:rounded-[48px] shadow-clay shrink-0 w-[280px] h-[280px] md:w-[420px] md:h-[420px] relative">
        <div className="relative rounded-[28px] md:rounded-[36px] overflow-hidden w-full h-full">
          <Image src="/images/avatar.jpg" alt="Macrine Jangu" fill sizes="420px" className="object-cover" priority />
        </div>
        <div className="absolute -bottom-2 right-2 bg-white flex items-center gap-2 px-4 py-2.5 rounded-full shadow-clay">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="font-body font-bold text-ink text-[15px] whitespace-nowrap">Available for work</span>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  const stats = [
    { value: '3+ Yrs', label: 'In Tech', desc: 'Software engineering, AI pipelines & automation systems.', accent: 'peach' },
    { value: '8+ Yrs', label: 'Marketing & Comms', desc: 'Brand strategy, campaign management & editorial work.', accent: 'sky' },
    { value: '7', label: 'Roles Across Industries', desc: 'Spanning tech, media, marketing & operations.', accent: 'lav' },
    { value: '🇰🇪', label: 'Based in Nairobi, Kenya', desc: 'Remote-ready and available for global collaborations.', accent: 'mint' },
  ];
  const bg = { peach: 'bg-peach-bg border-peach-border', sky: 'bg-sky-bg border-sky-border', lav: 'bg-lav-bg border-lav-border', mint: 'bg-mint-bg border-mint-border' };
  const badge = { peach: 'bg-peach-border', sky: 'bg-sky-border', lav: 'bg-lav-border', mint: 'bg-mint-border' };
  return (
    <section className="flex flex-col md:flex-row gap-4 md:gap-6 items-stretch max-w-[1560px] mx-auto px-6 md:px-[120px] py-8 md:py-10">
      {stats.map((s) => (
        <div key={s.label} className={`${bg[s.accent]} border-2 flex flex-1 flex-col gap-3 items-start p-6 rounded-3xl shadow-clay`}>
          <div className="flex items-center justify-between w-full">
            <p className="font-display font-extrabold text-ink text-[28px] md:text-[32px] whitespace-nowrap">{s.value}</p>
            <span className={`${badge[s.accent]} flex items-center justify-center rounded-2xl w-9 h-9 shadow-clay-inset text-base`}>✨</span>
          </div>
          <div className="flex flex-col gap-1 items-start w-full">
            <p className="font-display font-bold text-ink text-[16px] w-full">{s.label}</p>
            <p className="font-body text-ink-soft text-[15px] leading-[1.4] w-full">{s.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="flex flex-col md:flex-row gap-10 md:gap-20 items-center max-w-[1560px] mx-auto px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="bg-white flex flex-col gap-6 items-start p-8 rounded-[36px] shadow-clay shrink-0 w-full md:w-[460px]">
        <p className="font-display font-extrabold text-ink text-[18px] md:text-[20px]">Engineer First. Operator by Experience.</p>
        <div className="flex flex-col gap-4 items-start w-full">
          <div className="bg-sky-bg flex flex-col gap-2 items-start p-4 rounded-[20px] w-full">
            <div className="flex gap-2 items-center">
              <span className="flex items-center justify-center rounded-[14px] w-7 h-7 bg-sky-border shadow-clay-inset text-xs">💻</span>
              <p className="font-display font-bold text-ink text-[16px]">Software Engineering</p>
            </div>
            <p className="font-body text-ink-soft text-[15px]">Full-stack builds, FastAPI backends, Next.js frontends, and production-ready databases.</p>
          </div>
          <div className="w-full flex justify-center">
            <span className="flex items-center justify-center rounded-[14px] w-7 h-7 bg-[#fcf3cf] shadow-clay-inset text-xs">↓</span>
          </div>
          <div className="bg-peach-bg flex flex-col gap-2 items-start p-4 rounded-[20px] w-full">
            <div className="flex gap-2 items-center">
              <span className="flex items-center justify-center rounded-[14px] w-7 h-7 bg-peach-border shadow-clay-inset text-xs">📣</span>
              <p className="font-display font-bold text-ink text-[16px]">Growth &amp; Communications</p>
            </div>
            <p className="font-body text-ink-soft text-[15px]">Campaign strategy, CRM architecture, journalism, and brand communication at scale.</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 items-start w-full">
        <h2 className="font-display font-extrabold text-ink text-[28px] md:text-[36px]">Who I am</h2>
        <p className="font-body leading-[1.6] text-ink-soft text-[16px]">
          I completed Moringa School's full-stack software engineering programme in December 2026. Before software, I ran growth operations, technical infrastructure, and communications at Ascend Growth Partners, a remote-first staffing firm still building its own systems as it grew.
        </p>
        <p className="font-body leading-[1.6] text-ink-soft text-[16px]">
          I know exactly how systems fail in production. I was the one who got the call when they did. That experience made me a better engineer, one who builds for the people who have to use it, not just the machines that run it.
        </p>
        <a href="#work" className="bg-[#fcf3cf] flex items-start px-7 py-3.5 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[15px]">See My Work →</a>
      </div>
    </section>
  );
}

export function Skills() {
  const skills = [
    { icon: '🧠', title: 'Software Engineering', desc: 'Full-stack development from database schema to deployed frontend. HTML, CSS, JavaScript, Next.js 14, React, FastAPI, PostgreSQL, Supabase, Python, TypeScript.', bg: 'bg-lav-border' },
    { icon: '⚙️', title: 'AI & Automation', desc: 'Workflow automation, webhook pipelines, and applied AI builds. Production systems, not demos. n8n, Claude API, Webhook Pipelines, Prompt Engineering, Google Apps Script.', bg: 'bg-sky-border' },
    { icon: '📊', title: 'Growth, Marketing & Comms', desc: 'End-to-end campaign strategy, CRM architecture, journalism, and brand communication. Cold Outbound Strategy, Content Strategy, Video Production.', bg: 'bg-mint-border' },
  ];
  return (
    <section className="bg-white flex flex-col gap-10 md:gap-14 items-start max-w-[1560px] mx-auto px-6 md:px-[120px] py-16 md:py-[100px] rounded-t-[48px] shadow-clay">
      <div className="flex flex-col gap-3 items-center w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">Superpowers</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[28px] md:text-[36px] text-center">What I Bring</h2>
      </div>
      <div className="flex flex-col md:flex-row gap-6 items-start w-full">
        {skills.map((s) => (
          <div key={s.title} className="bg-white border border-cream flex flex-1 flex-col gap-4 items-start p-6 rounded-3xl shadow-clay">
            <div className="flex gap-4 items-center w-full">
              <span className={`${s.bg} flex items-center justify-center rounded-[22px] w-11 h-11 shadow-clay-inset text-lg shrink-0`}>{s.icon}</span>
              <p className="font-display font-bold text-ink text-[18px]">{s.title}</p>
            </div>
            <p className="font-body leading-[1.5] text-ink-soft text-[15px]">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
