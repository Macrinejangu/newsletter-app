import Head from 'next/head';
import { Nav, Hero, Stats, About, Skills } from '../components/PortfolioTop';
import { Projects, Experience } from '../components/PortfolioWork';
import { Testimonials, LiveDemo, Speaking, Creative, Newsletter, Contact, Footer } from '../components/PortfolioBottom';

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
        <div className="py-4">
          <Newsletter />
        </div>
        <Creative />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
