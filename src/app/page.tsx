import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { AgentRun } from '@/components/sections/AgentRun';
import { Work } from '@/components/sections/Work';
import { Studio } from '@/components/sections/Studio';
import { HowIWork } from '@/components/sections/HowIWork';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar onRed />
      <main id="main">
        <Hero />
        <AgentRun />
        <Studio />
        <Work />
        <HowIWork />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
