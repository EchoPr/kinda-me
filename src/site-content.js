export const asset = (filename) => import.meta.env.BASE_URL + 'assets/' + filename;

const email = import.meta.env.VITE_EMAIL?.trim() || 'pronin.arkady.work@gmail.com';

export const emailLink = 'mailto:' + email;

export const profileLinks = [
  {
    label: 'LinkedIn',
    href: import.meta.env.VITE_LINKEDIN_URL?.trim() || 'https://www.linkedin.com/in/arkady-pronin-8b94b342b/',
  },
  { label: 'Email', href: emailLink },
  {
    label: 'Telegram',
    href: import.meta.env.VITE_TELEGRAM_URL?.trim() || 'https://t.me/lavander_leaf',
  },
  {
    label: 'GitHub',
    href: import.meta.env.VITE_GITHUB_URL?.trim() || 'https://github.com/EchoPr?tab=repositories',
  },
];

export const projects = [
  {
    id: 'rahmat',
    title: 'rahmat.ru',
    category: 'Digital Employment',
    description: 'a job platform and digital services for foreign nationals',
    role: 'frontend developer',
    technologies: 'Next.js | React',
    image: 'rahmat.png',
    imageAlt: 'Rahmat dashboard with language exams and job listings',
  },
  {
    id: 'fishdev',
    title: 'fishdev.ru',
    category: 'Industrial Technology',
    description: 'a monitoring and automation ecosystem for fish farming',
    role: 'full-stack developer | design',
    technologies: 'Next.js | React | Kotlin',
    image: 'fishdev.png',
    imageAlt: 'Fishdev homepage with an illustration of a trout and its wireframe model',
  },
  {
    id: 'backtoapollo',
    title: 'backtoapollo.it',
    category: 'Creative Technology',
    description: 'a brand website for an AI-driven Italian creative agency',
    role: 'frontend developer',
    technologies: 'React',
    image: 'apollo.png',
    imageAlt: 'Back to Apollo homepage with its showreel featuring astronauts',
  },
];

export function projectHref(project) {
  return '#work/' + project.id;
}

export function readRoute() {
  const hash = window.location.hash.slice(1);

  if (hash === 'about' || hash === 'contact') {
    return { section: hash };
  }

  if (hash === 'work') return { section: 'work', index: 0 };

  const index = projects.findIndex((project) => projectHref(project) === '#' + hash);
  return index >= 0 ? { section: 'work', index } : { section: 'home' };
}
