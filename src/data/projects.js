import adminCmsBsi from '@/assets/admin_cms_bsi.webp';
import expenseImage from '@/assets/expense.png';
import landingPageBsi from '@/assets/landing_page_bsi.webp';
import movieImage from '@/assets/movie.png';
import palImage from '@/assets/pal.png';
import rulfreelancerImage from '@/assets/rulfreelancer.png';
import spkImage from '@/assets/spk.png';
import yiMtcImage from '@/assets/yi-mtc.webp';

export const PROJECTS = [
  {
    title: 'Landing Page BSI',
    description:
      'Developed a high-performance landing page for PT Berlian Sistem Informasi using Laravel 12, featuring seamless Instagram API integration, optimized SEO.',
    image: landingPageBsi,
    url: 'https://www.bsi.co.id/',
  },
  {
    title: 'Admin CMS BSI',
    description:
      'Built a streamlined Admin CMS for PT Berlian Sistem Informasi, enhancing the editorial experience through CKEditor implementation.',
    image: adminCmsBsi,
    url: 'https://www.bsi.co.id/',
  },
  {
    title: 'Yi Maintenance',
    description:
      'The "Project Yi Maintenance" for the Maintenance Department of PT Yasunaga Indonesia was developed using the Laravel 9 Framework and PostgreSQL database.',
    image: yiMtcImage,
    url: '',
  },
  {
    title: 'Decision Support Systems',
    description:
      'Project to create a decision support system application using the TOPSIS method in PHP.',
    image: spkImage,
    url: 'https://github.com/Syahrul14/SPK_TOPSIS',
  },
  {
    title: 'Movie App',
    description:
      'Creating a Movie App using React JS with the API from www.themoviedb.org.',
    image: movieImage,
    url: 'https://rul-movie-app.web.app/',
  },
  {
    title: 'Web Company Profile',
    description:
      'Project to create a company profile website for PT Propertindo Alam Lestari using CodeIgniter 3.',
    image: palImage,
    url: 'https://propertindoalamlestari.co.id/',
  },
  {
    title: 'Expense Tracker',
    description: 'Creating an Expense Tracker App with React JS.',
    image: expenseImage,
    url: 'https://rul-expense-tracker.web.app/',
  },
  {
    title: 'Landing Page Rul Freelancer',
    description: 'Creating a landing page project using React JS for Rul Freelancer.',
    image: rulfreelancerImage,
    url: 'https://rulfreelancer.web.app/',
  },
];
