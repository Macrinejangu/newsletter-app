import { useCallback, useEffect, useRef, useState } from 'react';
import { engineeringProjects, engineeringArchive } from '../lib/engineeringProjects';
import { projects, techExperience, growthExperience } from '../lib/portfolioData';

const accentBg = { peach: 'border-peach-border', sky: 'border-sky-border', lav: 'border-lav-border', mint: 'border-mint-border' };
const accentTxt = { peach: 'text-[#c06043]', sky: 'text-[#3477a8]', lav: 'text-[#6b4ea8]', mint: 'text-[#2e8b57]' };


function ProjectVisual({ project }) {
  if (!project.flow) {
    return <div className="h-[160px] w-full rounded-[20px] bg-gradient-to-br from-cream to-white flex items-center justify-center text-4xl shrink-0" aria-hidden="true">
      {project.category === 'Software Engineering' ? '💻' : project.category.includes('Automation') || project.category === 'Automation' ? '⚙️' : '📈'}
    </div>;
  }
  return (
    <div className="w-full min-h-[160px] rounded-[20px] bg-gradient-to-br from-cream to-white p-4 flex flex-col justify-center gap-2 shrink-0">
      <p className="font-body uppercase tracking-wider text-[10px] font-bold text-ink-soft">System flow · conceptual diagram</p>
      <div className="flex flex-col gap-1.5">
        {project.flow.map((step, index) => (
          <div key={step} className="flex gap-2 items-center"><span className="font-display font-bold text-[11px] text-ink-soft w-4 shrink-0">{String(index + 1).padStart(2, '0')}</span><span className={`flex-1 border ${accentBg[project.accent]} bg-white rounded-xl py-1.5 px-2.5 font-body text-[12px] font-semibold text-ink`}>{step}</span></div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <button type="button" onClick={(event) => onOpen(project, event.currentTarget)}
      className={`bg-white border-2 ${accentBg[project.accent]} flex flex-col gap-4 items-start p-4 rounded-[28px] shadow-clay text-left h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}>
      <ProjectVisual project={project} />
      <div className="flex flex-col gap-3 items-start pb-2 px-2 w-full">
        <div className="flex flex-col gap-1 items-start w-full">
          <p className={`font-body font-bold text-[13px] uppercase dark:text-ink-soft ${accentTxt[project.accent]}`}>{project.category}</p>
          <p className="font-display font-extrabold text-ink text-[17px] md:text-[20px]">{project.title}</p>
          {project.role && <p className="font-body font-medium text-ink-soft text-[12px]">{project.role}</p>}
        </div>
        <p className="font-body leading-[1.5] text-ink-soft text-[15px]">{project.desc}</p>
        <div className="flex flex-wrap gap-2 items-start w-full">
          {project.tags.map((tag) => <span key={tag} className="bg-cream px-3 py-1.5 rounded-full font-body font-medium text-ink text-[13px]">{tag}</span>)}
        </div>
        {project.status && <span className="font-body text-[12px] font-semibold text-ink-soft mt-auto">{project.status}</span>}
        <span className="font-display font-bold text-[13px] text-ink mt-auto">Read case study →</span>
      </div>
    </button>
  );
}

function ArchiveCard({ project, onOpen }) {
  return (
    <article className={`bg-white border-2 ${accentBg[project.accent]} rounded-[24px] shadow-clay-sm p-5 flex flex-col gap-3`}>
      <p className={`font-body text-[11px] font-bold uppercase dark:text-ink-soft ${accentTxt[project.accent]}`}>{project.role || 'Frontend foundations'}</p>
      <h3 className="font-display font-extrabold text-[17px] text-ink">{project.title}</h3>
      <p className="font-body text-[14px] leading-[1.5] text-ink-soft">{project.desc}</p>
      <div className="flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="bg-cream px-2.5 py-1 rounded-full font-body text-[12px] text-ink">{tag}</span>)}</div>
      <div className="mt-auto pt-1 flex gap-3 flex-wrap">
        {project.problem ? <button type="button" onClick={(e) => onOpen(project, e.currentTarget)} className="font-display font-bold text-[13px] text-ink">Read case study →</button> : null}
        {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" className="font-display font-bold text-[13px] text-ink underline underline-offset-4">View code ↗</a>}
        {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="font-display font-bold text-[13px] text-ink">View live ↗</a>}
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const panel = useRef(null);
  const closeButton = useRef(null);
  useEffect(() => {
    closeButton.current?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab' || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll('button:not([disabled]), a[href]'));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = previousOverflow; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] bg-ink/40 flex items-center justify-center p-4" onClick={onClose}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="bg-white rounded-[32px] shadow-clay max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-10" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <p className={`font-body font-bold text-[14px] uppercase dark:text-ink-soft ${accentTxt[project.accent]}`}>{project.category}</p>
          <button ref={closeButton} type="button" onClick={onClose} className="bg-cream rounded-full px-3 py-1.5 font-body font-bold text-ink-soft" aria-label="Close case study">Close</button>
        </div>
        <h3 id="project-dialog-title" className="font-display font-extrabold text-ink text-[22px] md:text-[28px] mt-2 mb-1">{project.title}</h3>
        {project.role && <p className="font-body font-semibold text-ink-soft text-[13px] mb-2">{project.role}{project.status ? " · " + project.status : ""}</p>}
        <p className="font-body text-ink-soft text-[18px] mb-6">{project.desc}</p>
        {project.flow && <div className="mb-6"><ProjectVisual project={project} /></div>}
        <h4 className="font-display font-bold text-ink text-[20px] mb-2">The problem</h4>
        <p className="font-body text-ink-soft text-[15px] leading-[1.7] mb-5">{project.problem}</p>
        <h4 className="font-display font-bold text-ink text-[20px] mb-2">{project.role ? 'My contribution' : 'What I built'}</h4>
        <ul className="list-disc pl-5 mb-5 flex flex-col gap-2">
          {project.what.map((item, index) => <li key={index} className="font-body text-ink-soft text-[15px] leading-[1.6]">{item}</li>)}
        </ul>
        <h4 className="font-display font-bold text-ink text-[20px] mb-2">Outcome</h4>
        <p className="bg-mint-bg border border-mint-border rounded-2xl p-4 font-body text-ink text-[15px] leading-[1.6] mb-5">{project.outcome}</p>
        {project.testing && <><h4 className="font-display font-bold text-ink text-[20px] mb-2">Quality & testing</h4><p className="font-body text-ink-soft text-[15px] leading-[1.6] mb-5">{project.testing}</p></>}
        <h4 className="font-display font-bold text-ink text-[20px] mb-2">{project.role ? 'Engineering takeaway' : "What I'd do differently"}</h4>
        <p className="font-body text-ink-soft text-[15px] leading-[1.6] mb-6">{project.reflection}</p>
        <div className="flex gap-3 flex-wrap">
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-[#e5dcf9] to-[#d6eaf8] px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[15px]">{project.liveLabel || "View Live"} →</a>}
          {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" className="bg-cream px-6 py-3 rounded-full shadow-clay-sm font-display font-extrabold text-ink text-[15px]">View Code →</a>}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [active, setActive] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const trigger = useRef(null);
  function openProject(project, button) { trigger.current = button; setActive(project); }
  const closeProject = useCallback(() => { setActive(null); requestAnimationFrame(() => trigger.current?.focus()); }, []);
  const crm = projects.find((project) => project.num === '02');
  const frontend = projects.find((project) => project.num === '06');
  const featured = [...engineeringProjects, ...(crm ? [crm] : [])];
  const professional = projects.filter((project) => !['02', '06'].includes(project.num));
  const archive = [...engineeringArchive, ...(frontend ? [{ ...frontend, role: 'Frontend foundations' }] : [])];
  const visibleArchive = showAll ? archive : archive.slice(0, 6);
  return (
    <section id="work" className="scroll-mt-20 flex flex-col gap-10 md:gap-14 items-start max-w-[1560px] mx-auto px-6 md:px-[120px] py-16 md:py-[100px]">
      <div className="flex flex-col gap-3 items-start w-full">
        <div className="bg-cream px-3.5 py-1.5 rounded-full shadow-clay-sm"><p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">Selected Work</p></div>
        <h2 className="font-display font-extrabold text-ink text-[24px] md:text-[36px] max-w-3xl">Work that solved an actual problem, not a portfolio line.</h2>
        <p className="font-body text-ink-soft leading-[1.6] max-w-2xl">From community connectivity and reliable backend systems to automation and frontend work. Each case study explains the problem, my contribution, and the limits of what was built.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">{featured.map((project) => <ProjectCard key={project.num} project={project} onOpen={openProject} />)}</div>
      <div className="w-full flex flex-col gap-5">
        <div><h3 className="font-display font-extrabold text-ink text-[22px] md:text-[28px]">Professional systems & automation</h3><p className="font-body text-ink-soft mt-2">Work across software, operations and business systems.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">{professional.map((project) => <ProjectCard key={project.num} project={project} onOpen={openProject} />)}</div>
      </div>
      <div id="engineering-projects" className="w-full flex flex-col gap-5">
        <div><p className="font-body text-ink-soft uppercase tracking-wider text-[12px] font-bold">Engineering archive</p><h3 className="font-display font-extrabold text-ink text-[22px] md:text-[28px] mt-1">The learning trail</h3><p className="font-body text-ink-soft mt-2 max-w-2xl">Smaller coursework, individual builds and team exercises that show the progression from web fundamentals to application development.</p></div>
        <div id="engineering-archive-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{visibleArchive.map((project) => <ArchiveCard key={project.num} project={project} onOpen={openProject} />)}</div>
        {archive.length > 6 && <button type="button" aria-expanded={showAll} aria-controls="engineering-archive-grid" onClick={() => setShowAll(!showAll)} className="bg-white border-2 border-lav-border rounded-full px-6 py-3 shadow-clay-sm self-start font-display font-bold text-ink text-[14px]">{showAll ? 'Show fewer projects' : `See all ${archive.length} archive projects →`}</button>}
      </div>
      {active && <ProjectDialog project={active} onClose={closeProject} />}
    </section>
  );
}

function TimelineCard({ item, dotColor, labelColor, side }) {
  const label = (
    <span className={`${labelColor} inline-flex items-start px-4 py-2 rounded-full shadow-clay-sm font-display font-bold text-ink text-[15px] md:text-[15px] whitespace-nowrap`}>
      {item.dates}
    </span>
  );
  const card = (
    <div className="bg-white flex flex-col items-start p-5 rounded-3xl shadow-clay w-full">
      <p className="font-display font-bold text-ink text-[16px] md:text-[18px] w-full">{item.role}</p>
      <p className={`font-body font-semibold ${dotColor} text-[15px] md:text-[15px] w-full mb-1`}>{item.company}</p>
      <p className="font-body text-ink-soft text-[14px] md:text-[15px] leading-[1.5] w-full">{item.desc}</p>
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
          <p className="font-display font-extrabold text-ink-soft text-[14px] uppercase">My Timeline</p>
        </div>
        <h2 className="font-display font-extrabold text-ink text-[28px] md:text-[36px] text-center">Experience</h2>
        <p className="font-body text-ink-soft text-[20px] md:text-[16px] text-center max-w-xl">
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
