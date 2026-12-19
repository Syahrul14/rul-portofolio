import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Tools from '@/components/sections/Tools';
import WorkExperience from '@/components/sections/WorkExperience';
import Loader from '@/components/ui/Loader';

const LOADER_DURATION_MS = 1000;

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, LOADER_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-indigo-950 font-preahvihear text-white">
      <AnimatePresence>{isLoading && <Loader />}</AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <WorkExperience />
            <Tools />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
