import personalSiteImg from '../assets/personalSite.png';
import mernGoogleBookImg from '../assets/mern-google-book-search.png';
import reactClickyImg from '../assets/reactClicky.png';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  role: string;
  location: string;
  greeting: string;
  headline: string;
  subheadline: string;
  availability: {
    show: boolean;
    label: string;
  };
  resumeUrl: string;
  socials: SocialLinks;
  quickFacts: {
    label: string;
    value: string;
  }[];
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface RoleEntry {
  title: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  tags?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageBg?: 'dark' | 'light';
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

/**
 * Edit this file to update all copy, experience entries, skills, and projects
 * across the entire site.
 */
export const profile: ProfileData = {
  name: 'Nicholas Marcionese',
  shortName: 'Nick Marcionese',
  monogram: '{NM}',
  role: 'Front-End Developer',
  location: 'Greater Philadelphia Area',
  greeting: 'Hello, my name is',
  headline: "I'm a Front-End Developer based in the Greater Philadelphia Area.",
  subheadline:
    'Building dynamic, data-driven web experiences with 10+ years of front-end engineering craft and a focus on clean, maintainable UI.',
  availability: {
    show: true,
    label: 'Open to new opportunities',
  },
  resumeUrl: '/NickMarcionese_Resume.pdf',
  socials: {
    github: 'https://github.com/nmarcionese',
    linkedin: 'https://www.linkedin.com/in/nick-marcionese-39504189/',
    email: 'nmarcionese@gmail.com',
  },
  quickFacts: [
    { label: 'location', value: 'Greater Philadelphia, PA' },
    { label: 'focus', value: 'Front-End / UI Engineering' },
    { label: 'experience', value: '10+ years in production' },
    { label: 'core_stack', value: 'React, TypeScript, JS, CSS' },
  ],
};

export const about = {
  paragraphs: [
    'Front-end developer in the Greater Philadelphia Area with 10+ years of experience in the ad-tech industry using JavaScript, CSS, and HTML to build dynamic, data-driven web and mobile advertisements. Focused on bringing that deep production experience to modern UI and front-end engineering roles.',
    'Completed the Penn LPS Coding Boot Camp to expand into modern full-stack JavaScript technologies including React, Node.js, Express, and relational/NoSQL databases.',
    'Dedicated, collaborative team member who enjoys digging into tough technical problems, helping teammates unblock issues, and putting in the craft to deliver polished solutions on tight deadlines.',
  ],
  metrics: [
    {
      value: '10+',
      label: 'Years Front-End',
      detail: 'Production JS, HTML5 & CSS',
    },
    {
      value: '4×',
      label: 'Promotions',
      detail: 'Jr. Engineer to Sr. Developer',
    },
    {
      value: '$20M+',
      label: 'Annual Ad Volume',
      detail: 'PointRoll automotive team',
    },
    {
      value: 'Penn LPS',
      label: 'Full-Stack Cert',
      detail: 'Modern React & Node.js',
    },
  ] satisfies HighlightMetric[],
  skillGroups: [
    {
      category: 'Languages',
      items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL / MySQL', 'Node.js'],
    },
    {
      category: 'Front-End & UI',
      items: ['React', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'Responsive Design', 'Dynamic HTML5'],
    },
    {
      category: 'Backend & Data',
      items: ['Express.js', 'REST APIs', 'MongoDB', 'Mongoose', 'Sequelize', 'JSON / XML'],
    },
    {
      category: 'Workflow & Design',
      items: ['Git & GitHub', 'Vite', 'Firebase Hosting', 'Adobe Creative Suite'],
    },
  ] satisfies SkillGroup[],
};

export const experience: RoleEntry[] = [
  {
    title: 'Senior Creative Developer',
    company: 'Sizmek',
    period: 'November 2015 — March 2019',
    location: 'King of Prussia, PA',
    summary:
      'Built custom data-driven web and mobile HTML5 experiences on the largest independent buy-side advertising platform, serving major enterprise automotive accounts.',
    highlights: [
      'Served as Lead Developer on the Lexus account, consistently meeting rapid turnarounds with high visual and technical accuracy.',
      'Created reusable templates converting dynamic JSON feeds (Lexus List of Dealers) into end-frame HTML5 offers for geo-targeted, personalized campaigns.',
      'Connected HTML5 units to Sizmek’s Dynamic Content Optimization (DCO) platform across banners, polite loads, takeovers, and expandables.',
    ],
    tags: ['JavaScript', 'HTML5', 'CSS3', 'JSON Feeds', 'DCO'],
  },
  {
    title: 'Senior Creative Developer',
    company: 'Cofactor',
    period: 'July 2014 — November 2015',
    location: 'King of Prussia, PA',
    summary:
      'Engineered interactive HTML5 creative frameworks during PointRoll’s reorganization into Cofactor and subsequent acquisition by Sizmek.',
    highlights: [
      'Built core JavaScript objects and modular utilities to transition legacy advertising production workflows from Flash to modern HTML5.',
      'Key contributor to the automotive team handling $20M+ in annual advertising campaigns — a critical driver of Sizmek’s 2015 acquisition.',
    ],
    tags: ['JavaScript', 'HTML5 Migration', 'Creative Tech'],
  },
  {
    title: 'Senior Production Engineer, Team Lead',
    company: 'PointRoll',
    period: 'July 2012 — July 2014',
    location: 'King of Prussia, PA',
    summary:
      'Led production engineering workflows for high-volume automotive accounts, mentoring engineers and enforcing strict brand and QA standards.',
    tags: ['Team Leadership', 'QA Standards', 'Client Delivery'],
  },
  {
    title: 'Senior Production Engineer',
    company: 'PointRoll',
    period: 'July 2011 — July 2012',
    location: 'King of Prussia, PA',
    summary:
      'Owned complex multi-format campaign builds and cross-browser compatibility for enterprise digital media accounts.',
  },
  {
    title: 'Production Engineer',
    company: 'PointRoll',
    period: 'September 2009 — June 2011',
    location: 'King of Prussia, PA',
    summary:
      'Developed custom interactive web advertisements, rich media expandables, and dynamic creative templates.',
  },
  {
    title: 'Junior Production Engineer',
    company: 'PointRoll',
    period: 'June 2008 — September 2009',
    location: 'King of Prussia, PA',
    summary:
      'Started on the front-end production engineering team and earned four consecutive promotions through company growth and two acquisitions.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'personal-site',
    title: 'Personal Portfolio',
    category: 'Portfolio & Branding',
    description:
      'Personal developer portfolio rebuilt with a modern Vite, React, TypeScript, and Tailwind CSS architecture, centralized typed content, and Firebase Hosting deployment.',
    image: personalSiteImg,
    imageBg: 'dark',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Firebase'],
    githubUrl: 'https://github.com/nmarcionese/nickmarcionese-info',
  },
  {
    id: 'mern-google-book-search',
    title: 'MERN Google Book Search',
    category: 'Full-Stack Web App',
    description:
      'Full-stack book discovery and reading-list application powered by the Google Books API, allowing users to search titles, inspect details, and persist favorites in MongoDB.',
    image: mernGoogleBookImg,
    imageBg: 'light',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Google Books API'],
    githubUrl: 'https://github.com/nmarcionese',
  },
  {
    id: 'react-clicky-game',
    title: 'Boot Camp Technology Clicky Game',
    category: 'Interactive React Game',
    description:
      'Fast-paced memory challenge built with React where cards shuffle on every click — testing component state management, score tracking, and responsive feedback.',
    image: reactClickyImg,
    imageBg: 'dark',
    technologies: ['React', 'JavaScript', 'CSS3', 'State Management'],
    githubUrl: 'https://github.com/nmarcionese',
  },
];

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;
