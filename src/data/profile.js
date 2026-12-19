import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Project' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  shortName: 'Syahrul',
  fullName: 'Syahrul Rizal',
  role: 'Fullstack Developer',
  hero: {
    experienceSummary: '3+ years of experience as a full-stack developer,',
    techSummary:
      'using Laravel and JavaScript frameworks such as React.js and Vue.js for web development.',
  },
  about: {
    taglinePrefix: 'A Designer who',
    taglineHighlight: 'cover',
    taglineCaption: 'Because if the cover does not impress you what else can?',
    headline: "I'm a Software Engineer",
    description:
      'Hello, I am a software developer with a passion for technology. I have experience in web development using PHP frameworks like Laravel, as well as JavaScript frameworks such as React.js and Vue.js. Currently, I am more interested in frontend engineering, creating interactive and engaging interfaces to provide the best user experience.',
  },
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Syahrul14',
      icon: faGithub,
      gradient: 'from-black to-sky-800',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/syahrul-rizal14',
      icon: faLinkedin,
      gradient: 'from-blue-600 to-sky-800',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/syahrul_rizal14?igsh=MXZnNDM4bnEwb2Y1dw==',
      icon: faInstagram,
      gradient: 'from-red-600 to-rose-800',
    },
  ],
  contact: {
    description:
      "Got any exciting project ideas? Or just want to have a chat? Feel free to reach out! I'm always open to new opportunities and collaborations.",
    email: 'syahrul.rizal258@gmail.com',
    instagramHandle: '@syahrul_rizal14',
    instagramUrl: 'https://www.instagram.com/syahrul_rizal14/?hl=id',
  },
};
