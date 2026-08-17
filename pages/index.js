import Head from 'next/head';
import { Nav, Hero, Stats, About, Skills } from '../components/PortfolioTop';
import { Projects, Experience } from '../components/PortfolioWork';
import { Testimonials, LiveDemo, Speaking, Creative, Contact, Footer } from '../components/PortfolioBottom';

export default function Home() {
  return (
    <>
      <Head>
        <title>Macrine Jangu, Software Engineer, AI &amp; Automation</title>
        <meta
          name="description"
          content="Macrine Jangu, software engineer and AI automation builder in Nairobi, Kenya. Full-stack projects, CRM architecture, and workflow automation."
        />
      </Head>
      <div className="bg-cream min-h-screen">
        <div className="max-w-[1440px] mx-auto">
          <Nav />
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Testimonials />
          <div className="py-4">
            <LiveDemo />
          </div>
          <Speaking />
          <Creative />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  );
}
