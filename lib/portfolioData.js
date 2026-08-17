export const projects = [
  {
    num: '01', category: 'Software Engineering', title: 'Alumni Community Platform',
    desc: 'Full-stack community platform built with Next.js 14, Supabase, and deployed on Vercel.',
    tags: ['Next.js 14', 'Supabase', 'Vercel'],
    problem: 'An alumni network needed a central platform to connect members, share resources, and maintain community engagement post-program.',
    what: [
      'Built the full platform using Next.js 14 App Router with server components, Supabase for authentication and real-time database, and Vercel for deployment.',
      'Implemented member profiles, community feed, and resource sharing with row-level security policies in Supabase.',
      'Designed the UI for accessibility and mobile responsiveness from the start.',
    ],
    outcome: 'Platform deployed and live on Vercel. Active users accessing community features.',
    reflection: 'This confirmed that I build better when I scope the data model first, before writing a single line of UI.',
    accent: 'lav',
  },
  {
    num: '02', category: 'Software Engineering', title: 'CRM Activity Dashboard',
    desc: 'Internal analytics dashboard built with FastAPI, React, and PostgreSQL. Tracks rep activity, pipeline health, and outreach performance in real time.',
    tags: ['FastAPI', 'React', 'PostgreSQL'],
    problem: 'Sales leadership had no real-time view into rep activity. Call volumes, email sends, and pipeline movement were buried in raw CRM exports.',
    what: [
      'Built a FastAPI backend that pulls and aggregates CRM activity data, stores it in PostgreSQL, and exposes clean REST endpoints.',
      'Built the React frontend with filterable views by rep, date range, and activity type.',
      'Designed the data model to support trend analysis over time, not just snapshot reporting.',
    ],
    outcome: 'Leadership got a live dashboard replacing manual weekly report pulls. Query response time under 300ms.',
    reflection: "I'd now build the API schema before the frontend. I spent unnecessary time reworking endpoints mid-build.",
    live: 'https://macrinejangu.github.io/CRM-Dashboard/',
    code: 'https://github.com/macrinejangu/CRM-Dashboard',
    accent: 'peach',
  },
  {
    num: '03', category: 'Automation', title: 'n8n Webhook Pipeline',
    desc: 'Multi-step n8n workflows connecting Leadbird, Close CRM, and webhook triggers with real-time reply routing.',
    tags: ['n8n', 'Webhooks', 'Close CRM'],
    problem: 'Positive and negative cold email replies were being missed or delayed by hours. No automated routing existed between the email tool and the CRM.',
    what: [
      'Designed and built a multi-step n8n workflow that listens for Leadbird webhook triggers and routes reply data into Close CRM in real time.',
      'Wrote conditional logic to classify reply types (positive, negative, OOO, custom) and trigger the appropriate CRM updates.',
      'Ran end-to-end verification with test payloads and documented the full pipeline architecture for handoff.',
    ],
    outcome: "Verified end-to-end functionality. Live trigger inconsistency from Leadbird's side remains an open issue, actively being resolved with vendor contacts.",
    reflection: 'Debugging a pipeline where one segment is outside your control taught me how to isolate responsibility precisely.',
    accent: 'sky',
  },
  {
    num: '04', category: 'Revenue Operations', title: 'Close CRM Architecture, Ascend Growth Partners',
    desc: 'Built the entire CRM system from zero: lead statuses, custom fields, pipelines, 12 workflows, smart views, and email sequences.',
    tags: ['Close CRM', 'RevOps', 'Workflow Design'],
    problem: 'Ascend had no CRM infrastructure. Leads were tracked manually, with no visibility into pipeline stage, outreach history, or rep activity.',
    what: [
      'Architected the full Close CRM system from scratch: lead statuses, custom fields, 12 automated workflows, smart views, and a 17-day 11-touch SDR cadence.',
      'Built custom call outcome fields, SMS satellite workflow, and Smart View filter logic to surface the right leads at the right time.',
      'Designed and documented SOPs for cadence use, campaign setup, and CRM hygiene.',
    ],
    outcome: 'Reduced manual lead processing time significantly. The system now runs a complete outbound motion with minimal ops overhead.',
    reflection: 'The initial build ran too narrow in scope. I learned to scope builds wider before execution and run reconnaissance before touching live systems.',
    accent: 'mint',
  },
  {
    num: '05', category: 'Operations & Automation', title: 'Issue Log System, Google Apps Script',
    desc: 'Automated issue tracking system connecting Google Forms, Sheets, and Google Chat with Eisenhower Matrix and RACI fields.',
    tags: ['Google Apps Script', 'Automation', 'Process'],
    problem: 'The team had no structured way to log, prioritize, or assign operational issues. Problems were reported ad hoc in chat and lost.',
    what: [
      'Built a Google Apps Script system connecting a Google Form intake, Google Sheets log, and automated Google Chat notification on submission.',
      'Added Eisenhower Matrix priority fields and RACI assignment columns to force structured triage on every issue.',
      'Enforced the rule that all work routes through the issue log before touching any live system.',
    ],
    outcome: 'Issues now tracked, prioritized, and assigned within minutes of submission. Zero-loss incident log since launch.',
    reflection: "The real win wasn't the code. It was the behavioral change. Building the system meant nothing without team buy-in on the process first.",
    accent: 'peach',
  },
  {
    num: '06', category: 'Software Engineering', title: 'Neumorphism Login & Signup UI',
    desc: 'A login and signup interface built to master the neumorphic design pattern using only HTML, CSS, and vanilla JS.',
    tags: ['HTML/CSS', 'Vanilla JS', 'UI Design'],
    problem: "Most tutorial UI work stops at 'looks fine.' I wanted to actually understand what makes soft-shadow depth read correctly across form states without a framework doing it for me.",
    what: [
      'Built the full neumorphic shadow system by hand: light and dark shadow pairs, correct blur and spread ratios, and consistent depth across every interactive element.',
      'Implemented form validation states and transitions in vanilla JS, no library.',
      'Made it fully responsive without the soft-shadow effect breaking on smaller screens.',
    ],
    outcome: 'Deployed and live. A clean reference build I go back to whenever a project needs this depth treatment.',
    reflection: "Neumorphism is deceptively hard to get right in code. I'd rather ship one polished UI pattern I actually understand than ten shallow ones.",
    live: 'https://macrinejangu.github.io/login-form/',
    code: 'https://github.com/macrinejangu/login-form',
    accent: 'lav',
  },
];

export const techExperience = [
  {
    role: 'Technical Operations Lead Consultant', company: 'Ascend Growth Partners', dates: 'Sep 2025, Present', current: true,
    desc: 'Own the CRM architecture and outbound systems end to end. Built the Close CRM from zero (pipelines, workflows, smart views) and the n8n webhook pipeline connecting Leadbird replies into it in real time.',
  },
  {
    role: 'AI & Automations, Technical Support', company: 'xFusion.io', dates: 'May 2024, Present', current: true,
    desc: 'Build and maintain workflow automations and provide technical support across the org.',
  },
];

export const growthExperience = [
  { role: 'Digital Marketing Manager', company: 'MGE Group', dates: 'Jun 2022, Apr 2024', desc: 'Ran digital marketing strategy and execution.' },
  { role: 'Marketing & Communications Consultant', company: "United Women's Council", dates: 'Jan 2022, Mar 2024', desc: 'Scripted, shot, edited, and distributed a campaign video for this civic education and gender equity organization.' },
  { role: 'Marketing Associate', company: 'ICT Life Limited', dates: 'Jan 2021, Jun 2022', desc: 'Marketing execution and support.' },
  { role: 'Editorial Intern', company: 'Radio Africa Group', dates: 'Jan 2020, Dec 2020', desc: 'Editorial work in a newsroom environment. Where the writing discipline behind every case study on this site actually started.' },
  { role: 'Digital Marketing Trainee / Consultant', company: 'Ardy Marketing Agency', dates: 'Apr 2018, Dec 2019', desc: 'First real marketing role. Where the digital marketing foundation got laid.' },
];

export const testimonialQuotes = [
  { quote: 'Macrine, you have developed a handful of processes already going into your second week. Good job!', ctx: 'All-company Slack announcement', img: 't1' },
  { quote: 'Thanks for building the great system in Instantly and coordinating the Leadbird efforts.', ctx: 'Team kudos, 4 engaged leads milestone', img: 't2' },
  { quote: "I've seen you step into your leadership in a way I haven't seen before. You've always been a great learner and grower — but I'm seeing you bring it to another level now. I'm so proud of you.", ctx: 'Direct Slack message', img: 't3' },
  { quote: 'The way you have leaned in, applied yourself, and really grown from these opportunities is admirable. You are leading by example. Go girl!', ctx: 'Direct message', img: 't5' },
];

export const speakingTopics = [
  { cat: 'Talk / Panel', title: 'Career Transition: Communications to Code', desc: 'What it actually takes to move from a communications and operations background into software engineering. No polished-arrival story, the real mechanics of the switch.' },
  { cat: 'Talk / Panel', title: 'Women in Tech: Building a Visible Track Record', desc: 'Why credibility in tech is built through documented, public work, not just skill. Practical framing for women navigating the same path.' },
  { cat: 'Talk / Panel', title: 'Systems Thinking for Engineers', desc: 'How operator experience, the kind you get running real campaigns and CRMs, changes how you design and debug software.' },
  { cat: 'Moderator', title: 'Panels on AI Adoption & Career Change', desc: 'Comfortable holding a room, keeping panelists on time and on topic, and asking the question the audience actually wants answered.' },
];

export const opsDocs = [
  { cat: 'Sales Playbook', title: 'Post-Reply Sales Motion Playbook v2', desc: 'End-to-end playbook converting positive cold email replies into booked interviews within four calendar days. Covers the full LDR-SDR-RevOps motion, every script, objection branch, and Close CRM stage transition.', link: 'https://drive.google.com/file/d/1GU7ALRns9zsLkCnNUFHSa8_iVAZNs7DR/view', linkLabel: 'View document' },
  { cat: 'Onboarding Framework', title: '30-60-90 Day Onboarding Roadmap', desc: 'Structured onboarding plan built for the Growth Coordinator role. Phases cover tool fluency, outreach ownership, booking consistency, and playbook authorship with defined success criteria at each milestone.', link: 'https://drive.google.com/file/d/18d2cT8sMp3czQ4h-JSjNen-NLiCdDAOn/view', linkLabel: 'View document' },
  { cat: 'Strategy Memo', title: 'Theory of Constraints: Growth Bottleneck Analysis', desc: 'Applied Theory of Constraints to identify top-of-funnel lead volume as the binding constraint in the revenue engine. Defines execution priorities, ICP alignment, and metric thresholds across the full funnel.', link: 'https://drive.google.com/file/d/13SKzuVxAZKFnc8mwoGaRtCQsgGVSoM6e/view', linkLabel: 'View document' },
];

export const writingSamples = [
  { cat: 'Analysis / Technology', title: 'Artificial Intelligence and Conscious Bias in Kenya', desc: 'Examines how AI systems encode bias in the Kenyan context and what accountability looks like when technology outpaces regulation.', link: 'https://medium.com/@macrinejangu/artificial-intelligence-and-conscious-bias-in-kenya-e81dc8605acd', linkLabel: 'Read on Medium' },
  { cat: 'Policy / Education', title: "Kenya's Debt Crisis and Its Impact on Education", desc: "Traces the downstream effects of Kenya's debt burden on the education sector, funding gaps, teacher shortages, and access inequities.", link: 'https://medium.com/@macrinejangu/understanding-kenyas-debt-challenges-and-its-impact-on-education-0b1e677e2f98', linkLabel: 'Read on Medium' },
  { cat: 'Health Policy', title: 'The State of Healthcare in Kenya Today', desc: "A ground-level assessment of Kenya's healthcare system, infrastructure gaps, policy failures, and what sustainable reform would require.", link: 'https://medium.com/@macrinejangu/the-state-of-healthcare-in-the-country-today-46a0621c0b18', linkLabel: 'Read on Medium' },
  { cat: 'Climate / Agriculture', title: 'Sustainable Farming: Combating Climate Change', desc: 'Explores sustainable agricultural practices as a climate response with a focus on smallholder farmers and systemic change in the African context.', link: 'https://medium.com/@macrinejangu/sustainable-farming-combating-climate-change-0e1aa542525b', linkLabel: 'Read on Medium' },
  { cat: 'LinkedIn / Employer Branding', title: 'Building in Public at Ascend Growth Partners', desc: 'Series of LinkedIn posts documenting the systems, people, and processes behind building a remote-first staffing firm.', link: 'https://www.linkedin.com/in/jangumacrine', linkLabel: 'View on LinkedIn' },
];

export const designSamples = [
  { cat: 'Pitch Deck / Investor Materials', title: 'MGEC Capital Pitch Deck', desc: 'Designed the investor pitch deck for MGEC Capital, a boutique fund management firm targeting PE and real estate fund managers across the UK, Europe, and Asia.', link: 'https://drive.google.com/file/d/1LrbuEnOgpu3FG6oC8VN9JUFrRImhcEb1/view', linkLabel: 'View deck' },
  { cat: 'Campaign Strategy / Marketing', title: 'Akiba Bank Mobile App Launch Campaign', desc: 'Full campaign strategy for the Akiba Bank mobile app targeting the farming community. Includes social media calendar, influencer framework, UGC strategy, and a 3-month content plan.', link: 'https://drive.google.com/file/d/1ife74sQ83eOxtPeSVTkNHoCvHh3QiJK4/view', linkLabel: 'View strategy' },
  { cat: 'Advocacy / Employer Branding', title: 'Code Her Way: Campaign Visual', desc: 'Designed and wrote the creative for the #CodeHerWay campaign spotlighting women developers at Native Coders.', link: 'https://drive.google.com/file/d/1H0FweeMvOzqVr0TuAk2p_0aq1zDJc6Hz/view', linkLabel: 'View visual' },
  { cat: 'Ops Tool / Team Management', title: 'Weekly Energy Scorecard', desc: 'Built and ran a weekly energy management scorecard for the operations team at xFusion across physical, emotional, mental, and environmental dimensions.', link: 'https://drive.google.com/file/d/1p1xX85reDXMlD4bhW6uZTTCvcwIYorWi/view', linkLabel: 'View scorecard' },
];

export const videoSample = {
  cat: 'Video Production / Advocacy', title: "UWC: United Women's Council Campaign Video",
  desc: "Scripted, shot, edited, posted, and monitored performance for a campaign video for the United Women's Council, a civic education and gender equity organization founded in 2022.",
  link: 'https://drive.google.com/file/d/14EVsEvWOpZt3CMqSp7syX92aPfd_mCt2/view', linkLabel: 'Watch video',
};

