import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';
import backgroundImage from '@/assets/background.jpg';
import { fadeInUp, staggerContainer } from '@/constants/animations';
import { PROFILE } from '@/data';

const Hero = () => {
  const handleScrollToProjects = (event) => {
    event.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="home"
      className="relative flex items-center justify-center min-h-screen overflow-hidden text-white"
      variants={staggerContainer(0.2)}
      initial="hidden"
      animate="visible"
    >
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 object-cover w-full h-full opacity-30"
      />

      <motion.div
        className="container relative z-10 px-4 mx-auto text-center"
        variants={fadeInUp(40, 0.7)}
      >
        <motion.div
          className="flex items-center justify-center gap-2 mb-4"
          variants={fadeInUp(30, 0.7)}
        >
          <span className="relative text-2xl text-yellow-500 animate-spin-star -top-4 left-2">
            ⭐
          </span>
          <h1 className="text-2xl font-bold lg:text-5xl">
            Hello it&apos;s me, {PROFILE.shortName}
          </h1>
          <span className="text-3xl animate-wave lg:text-7xl" aria-hidden="true">
            👋
          </span>
        </motion.div>

        <motion.h2
          className="mb-8 text-5xl font-bold text-rose-500 lg:text-7xl"
          variants={fadeInUp(30, 0.7)}
        >
          I&apos;m a {PROFILE.role}
        </motion.h2>

        <motion.p className="mb-3 font-bold lg:text-2xl" variants={fadeInUp(20, 0.6)}>
          {PROFILE.hero.experienceSummary}
        </motion.p>
        <motion.p className="mb-8 lg:text-2xl" variants={fadeInUp(20, 0.6)}>
          {PROFILE.hero.techSummary}
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-3 mb-10"
          variants={fadeInUp(20, 0.6)}
        >
          {PROFILE.socials.map(({ name, url, icon, gradient }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`inline-flex items-center justify-center rounded-full bg-gradient-to-r ${gradient} p-2.5 shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl`}
            >
              <FontAwesomeIcon icon={icon} className="text-2xl text-white" />
            </a>
          ))}
        </motion.div>

        <motion.a
          href="#projects"
          onClick={handleScrollToProjects}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 mx-auto text-white transition-colors rounded-full shadow-lg bg-rose-600 hover:bg-rose-500"
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        >
          <FontAwesomeIcon icon={faArrowDown} />
          <span>Scroll Down</span>
        </motion.a>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
