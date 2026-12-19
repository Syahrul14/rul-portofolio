import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '@/constants/animations';
import { EXPERIENCES } from '@/data';

const WorkExperience = () => {
  return (
    <section id="experience" className="container px-4 py-12 mx-auto mt-8">
      <motion.div
        variants={fadeInUp(20, 0.5)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        <SectionHeading
          title="🏢 Work Experience"
          subtitle="I have experience working as a software engineer, including projects in web application development as a full-stack and frontend developer."
        />
      </motion.div>

      <motion.div
        className="relative ml-4 border-l border-gray-400/60"
        variants={staggerContainer(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        {EXPERIENCES.map((exp) => (
          <motion.div
            key={`${exp.company}-${exp.period}`}
            className="relative pl-8 mb-10 last:mb-0"
            variants={fadeInUp(20, 0.5)}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-rose-500"
            />
            <p className="text-sm text-yellow-400">{exp.period}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{exp.position}</h3>
            <h4 className="text-lg font-medium text-blue-400">
              {exp.company}, ({exp.location})
            </h4>
            <p className="mt-2 leading-relaxed text-gray-300">{exp.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default WorkExperience;
