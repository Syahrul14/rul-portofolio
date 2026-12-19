import { motion } from 'framer-motion';
import astronautImage from '@/assets/astronaut.png';
import gmailImage from '@/assets/gmail.svg';
import instagramImage from '@/assets/instagram.svg';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp, VIEWPORT_CONFIG } from '@/constants/animations';
import { PROFILE } from '@/data';

const Contact = () => {
  const { description, email, instagramHandle, instagramUrl } = PROFILE.contact;

  return (
    <section id="contact" className="container mx-auto px-4 py-12">
      <motion.div
        variants={fadeInUp(20, 0.6)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
      >
        <SectionHeading title="🍻 Let's Get Connected" subtitle={description} />
      </motion.div>

      <motion.div
        className="mt-8 flex items-center gap-4 rounded-lg border-2 border-white/80 bg-white/5 p-6 shadow-lg backdrop-blur-sm lg:w-2/5"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.6 }}
      >
        <motion.img
          src={astronautImage}
          alt="Astronaut illustration"
          className="w-20 shrink-0 lg:w-28"
          animate={{ rotate: [-8, 8] }}
          transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3, ease: 'easeInOut' }}
        />

        <div className="min-w-0">
          <h3 className="font-bold text-white">Contact Me On:</h3>
          <a
            href={`mailto:${email}`}
            className="mt-3 flex items-center gap-3 text-gray-200 transition-colors hover:text-rose-400"
          >
            <img src={gmailImage} alt="Gmail" className="h-6 w-6 shrink-0" />
            <span className="truncate">{email}</span>
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-3 text-gray-200 transition-colors hover:text-rose-400"
          >
            <img src={instagramImage} alt="Instagram" className="h-6 w-6 shrink-0" />
            <span className="truncate">{instagramHandle}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
