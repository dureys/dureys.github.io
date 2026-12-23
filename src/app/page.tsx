import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { CatchIt } from '@/components/sections/CatchIt';
import { Planner } from '@/components/sections/Planner';
import { AgentRun } from '@/components/sections/AgentRun';
import { Work } from '@/components/sections/Work';
import { Studio } from '@/components/sections/Studio';
import { HowIWork } from '@/components/sections/HowIWork';
import { Experience } from '@/components/sections/Experience';
import { JobAds } from '@/components/sections/JobAds';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <CatchIt />
        <Work />
        <Planner />
        <AgentRun />
        <Studio />
        <JobAds />
        <HowIWork />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
