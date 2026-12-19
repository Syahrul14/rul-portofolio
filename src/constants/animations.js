export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
};

export const staggerContainer = (stagger = 0.2, delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const fadeInUp = (y = 30, duration = 0.6) => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease: 'easeOut' },
  },
});

export const fadeIn = (duration = 0.6, delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration, delay, ease: 'easeOut' },
  },
});
