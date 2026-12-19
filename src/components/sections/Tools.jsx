import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '@/constants/animations';
import { SKILLS } from '@/data';

const Tools = () => {
  return (
    <section id="skills" className="container mx-auto mt-10 px-4 py-10 text-center">
      <motion.div
        variants={fadeInUp(20, 0.5)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        <SectionHeading
          title="🚀 Specialized Skills"
          subtitle="These are the tools I usually use for my work."
          titleClassName="text-white lg:text-5xl"
          centered
        />
      </motion.div>

      <motion.div
        className="flex flex-wrap items-center justify-center gap-6"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        {SKILLS.map(({ name, icon, image, colorClass, animationClass }) => (
          <motion.div
            key={name}
            variants={fadeInUp(20, 0.5)}
            className="flex w-28 flex-col items-center justify-center gap-3 p-2"
          >
            {icon ? (
              <FontAwesomeIcon
                icon={icon}
                className={`text-6xl lg:text-7xl ${colorClass} ${animationClass}`}
              />
            ) : (
              <img
                src={image}
                alt={name}
                className={`h-16 w-16 object-contain ${animationClass}`}
              />
            )}
            <p className="text-sm text-white sm:text-base">{name}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Tools;
