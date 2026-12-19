import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/data';

const Navbar = () => {
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -45% 0px',
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleScroll = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveLink(targetId);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-md items-center justify-center rounded-full bg-white/25 px-2 py-1 text-white shadow-lg drop-shadow-md backdrop-blur-sm md:max-w-5xl md:px-4 md:py-2 lg:px-8 lg:py-4"
      >
        <ul className="flex items-center gap-2 text-xs font-semibold sm:gap-4 md:text-sm lg:text-base">
          {NAV_LINKS.map(({ id, label }) => {
            const isActive = activeLink === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => handleScroll(id)}
                  className={`p-2 transition-colors ${
                    isActive ? 'text-rose-500' : 'text-white hover:text-rose-500'
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
