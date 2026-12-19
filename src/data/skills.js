import {
  faCss3Alt,
  faFigma,
  faLaravel,
  faReact,
  faVuejs,
} from '@fortawesome/free-brands-svg-icons';
import photoshopIcon from '@/assets/photoshop.svg';

export const SKILLS = [
  {
    name: 'Laravel',
    icon: faLaravel,
    colorClass: 'text-red-600',
    animationClass: 'animate-twinkle',
  },
  {
    name: 'React',
    icon: faReact,
    colorClass: 'text-blue-500',
    animationClass: 'animate-rotate',
  },
  {
    name: 'Vue.js',
    icon: faVuejs,
    colorClass: 'text-green-500',
    animationClass: 'animate-flip-up',
  },
  {
    name: 'CSS',
    icon: faCss3Alt,
    colorClass: 'text-blue-500',
    animationClass: 'animate-flip',
  },
  {
    name: 'Figma',
    icon: faFigma,
    colorClass: 'text-white',
    animationClass: 'animate-zoom-out',
  },
  {
    name: 'Photoshop',
    image: photoshopIcon,
    animationClass: 'animate-jump',
  },
];
