import { useState } from 'react';
import { projects, techExperience, growthExperience } from '../lib/portfolioData';

const accentBg = { peach: 'border-peach-border', sky: 'border-sky-border', lav: 'border-lav-border', mint: 'border-mint-border' };
const accentTxt = { peach: 'text-[#c06043]', sky: 'text-[#3477a8]', lav: 'text-[#6b4ea8]', mint: 'text-[#2e8b57]' };

export function Projects() {
  const [active, setActive] = useState(null);
  return (
    <section id="work" className="flex flex-col gap-10 md:gap-14 items-start max-w-[1560px] mx-auto px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="flex flex-col gap-3 items-start w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[17px] uppercase">Selected Work</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[32px] md:text-[48px] max-w-3xl">
          Work that solved an actual problem, not a portfolio line.
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {projects.map((p) => (
          <button
            key={p.num}
            onClick={() => setActive(p)}
            className={`bg-white border-2 ${accentBg[p.accent]} flex flex-col gap-5 items-start p-4 rounded-[28px] shadow-clay text-left h-full`}
          >
            <div className="h-[160px] w-full rounded-[20px] bg-gradient-to-br from-cream to-white flex items-center justify-center text-4xl shrink-0">
              {p.category === 'Software Engineering' ? '💻' : p.category.includes('Automation') || p.category === 'Automation' ? '⚙️' : '📈'}
            </div>
            <div className="flex flex-col gap-3 items-start pb-2 px-2 w-full">
              <div className="flex flex-col gap-1 items-start w-full">
                <p className={`font-body font-bold text-[17px] uppercase ${accentTxt[p.accent]}`}>{p.category}</p>
                <p className="font-display font-extrabold text-ink text-[22px] md:text-[26px]">{p.title}</p>
              </div>
              <p className="font-body leading-[1.5] text-ink-soft text-[19px]">{p.desc}</p>
              <div className="flex flex-wrap gap-2 items-start w-full">
                {p.tags.map((t) => (
                  <span key={t} className="bg-cream flex items-start px-3 py-1.5 rounded-full font-body font-medium text-ink text-[17px] whitespace-nowrap">{t}</span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-[100] bg-ink/40 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <div className="bg-white rounded-[32px] shadow-clay max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-10" onClick={(e) => e.stopPropagation()}>
            <p className={`font-body font-bold text-[17px] uppercase ${accentTxt[active.accent]}`}>{active.category}</p>
            <h3 className="font-display font-extrabold text-ink text-[30px] md:text-[38px] mt-2 mb-1">{active.title}</h3>
            <p className="font-body text-ink-soft text-[20px] mb-6">{active.desc}</p>

            <p className="font-display font-bold text-ink text-[20px] mb-2">The problem</p>
            <p className="font-body text-ink-soft text-[19px] leading-[1.7] mb-5">{active.problem}</p>

            <p className="font-display font-bold text-ink text-[20px] mb-2">What I built</p>
            <ul className="list-disc pl-5 mb-5 flex flex-col gap-2">
              {active.what.map((w, i) => <li key={i} className="font-body text-ink-soft text-[19px] leading-[1.6]">{w}</li>)}
            </ul>

            <p className="font-display font-bold text-ink text-[20px] mb-2">Outcome</p>
            <p className="bg-mint-bg border border-mint-border rounded-2xl p-4 font-body text-ink text-[19px] leading-[1.6] mb-5">{active.outcome}</p>

            <p className="font-display font-bold text-ink text-[20px] mb-2">What I'd do differently</p>
            <p className="font-body text-ink-soft text-[19px] leading-[1.6] mb-6">{active.reflection}</p>

            <div className="flex gap-3 flex-wrap">
              {active.live && <a href={active.live} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[19px]">View Live →</a>}
              {active.code && <a href={active.code} target="_blank" rel="noopener noreferrer" className="bg-cream px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[19px]">View Code →</a>}
              <button onClick={() => setActive(null)} className="bg-white border border-cream px-6 py-3 rounded-full font-body font-bold text-ink-soft text-[19px] ml-auto">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function TimelineCard({ item, dotColor, labelColor, side }) {
  const label = (
    <span className={`${labelColor} inline-flex items-start px-4 py-2 rounded-full shadow-clay-sm font-display font-bold text-ink text-[18px] md:text-[19px] whitespace-nowrap`}>
      {item.dates}
    </span>
  );
  const card = (
    <div className="bg-white flex flex-col items-start p-5 rounded-3xl shadow-clay w-full">
      <p className="font-display font-bold text-ink text-[21px] md:text-[24px] w-full">{item.role}</p>
      <p className={`font-body font-semibold ${dotColor} text-[18px] md:text-[19px] w-full mb-1`}>{item.company}</p>
      <p className="font-body text-ink-soft text-[17px] md:text-[18px] leading-[1.5] w-full">{item.desc}</p>
    </div>
  );
  return (
    <div className="flex gap-3 md:gap-6 items-center w-full">
      {side === 'left' ? (
        <>
          <div className="hidden md:flex flex-1 flex-col items-end">{label}</div>
          <span className={`hidden md:block w-3 h-3 rounded-full shrink-0 ${item.current ? dotColor.replace('text-', 'bg-') : 'bg-white border-2 border-cream'}`} />
          <div className="flex-1 w-full">{card}</div>
        </>
      ) : (
        <>
          <div className="flex-1 w-full">{card}</div>
          <span className={`hidden md:block w-3 h-3 rounded-full shrink-0 ${item.current ? dotColor.replace('text-', 'bg-') : 'bg-white border-2 border-cream'}`} />
          <div className="hidden md:flex flex-1 flex-col items-start">{label}</div>
        </>
      )}
      <div className="md:hidden">{label}</div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="bg-white flex flex-col gap-10 md:gap-16 items-start max-w-[1560px] mx-auto px-6 md:px-[120px] py-16 md:py-[100px] rounded-[36px] md:rounded-[48px] shadow-clay">
      <div className="flex flex-col gap-3 items-center w-full">
        <div className="bg-cream flex items-start px-3.5 py-1.5 rounded-full shadow-clay-sm">
          <p className="font-display font-extrabold text-ink-soft text-[17px] uppercase">My Timeline</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[38px] md:text-[48px] text-center">Experience</h2>
        <p className="font-body text-ink-soft text-[20px] md:text-[21px] text-center max-w-xl">
          I&apos;ve worked across industries and geographies, mostly in growth, marketing, and communications, and now in tech.
        </p>
      </div>
      <div className="w-full flex flex-col gap-10 md:gap-14">
        <div>
          <p className="font-display font-bold text-[#6b4ea8] text-[20px] mb-5">Tech</p>
          <div className="flex flex-col gap-5">
            {techExperience.map((item, i) => (
              <TimelineCard key={item.role} item={item} dotColor="text-[#6b4ea8]" labelColor="bg-lav-border" side={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </div>
        </div>
        <div>
          <p className="font-display font-bold text-[#c06043] text-[20px] mb-5">Growth, Marketing &amp; Communications</p>
          <div className="flex flex-col gap-5">
            {growthExperience.map((item, i) => (
              <TimelineCard key={item.role} item={item} dotColor="text-[#c06043]" labelColor="bg-peach-border" side={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
