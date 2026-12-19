import { motion } from 'framer-motion';
import astronautImage from '@/assets/astronaut.png';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '@/constants/animations';
import { PROFILE } from '@/data';

const About = () => {
  const { fullName, about } = PROFILE;

  return (
    <motion.section
      id="about"
      className="mt-8 flex items-center justify-center bg-indigo-950 py-12 text-white"
      variants={staggerContainer(0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
    >
      <div className="container mx-auto px-4 text-center">
        <motion.h2 className="mb-8 text-3xl font-bold lg:text-5xl" variants={fadeInUp()}>
          🧑‍🚀 About Me
        </motion.h2>

        <motion.p className="mb-8 text-2xl" variants={fadeInUp()}>
          Hello! I Am <span className="font-bold text-rose-500">{fullName}</span>
        </motion.p>

        <motion.div
          className="flex flex-col items-center justify-center gap-6 sm:flex-row"
          variants={fadeInUp()}
        >
          <div className="w-40 sm:w-36 md:w-48 lg:w-64">
            <img src={astronautImage} alt="Astronaut illustration" className="w-full" />
          </div>

          <div className="text-center sm:text-left">
            <p className="text-lg">{about.taglinePrefix}</p>
            <h3 className="mt-2 text-2xl">
              Judges a Book by its{' '}
              <span className="custom-cover inline-block font-bold text-rose-500">
                {about.taglineHighlight}
              </span>
              ...
            </h3>
            <p className="mt-3 text-gray-300">{about.taglineCaption}</p>
          </div>
        </motion.div>

        <motion.div className="mx-auto mt-16 max-w-4xl" variants={fadeInUp()}>
          <h3 className="text-3xl font-bold lg:text-5xl">{about.headline}</h3>
          <p className="mt-6 leading-relaxed text-gray-200">{about.description}</p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
