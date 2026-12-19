import { motion } from 'framer-motion';
import ProjectCard from '@/components/ui/ProjectCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '@/constants/animations';
import { PROJECTS } from '@/data';

const Projects = () => {
  return (
    <section id="projects" className="container mx-auto mt-16 px-4 py-10">
      <motion.div
        variants={fadeInUp(20, 0.5)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        <SectionHeading
          title="👷 My Projects"
          subtitle="I understand that completing a task well is important, but sharing our experiences and achieving success together is far more valuable."
        />
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        {PROJECTS.map((project) => (
          <motion.div key={project.title} variants={fadeInUp(30, 0.5)}>
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              url={project.url}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
