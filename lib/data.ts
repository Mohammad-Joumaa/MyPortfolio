export const profile = {
  name: 'Mohammad Joumaa',
  role: 'AI & Full-Stack Engineer',
  location: 'Nabatieh, Lebanon',
  email: 'mohammadajoummaa@gmail.com',
  github: 'https://github.com/Mohammad-Joumaa',
  linkedin: 'https://linkedin.com/in/mohammad-joumaa',
  whatsapp: '96176624296', // replace with your real number, digits only
  intro:
    'I design and build intelligent, user-centered applications, blending machine learning and computer vision with clean full-stack engineering to solve real-world problems.',
}

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  description: string
  tags: string[]
}

export const experiences: Experience[] = [
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Hirlytics',
    location: 'Beirut, Lebanon · Remote',
    period: 'Feb 2025 — Aug 2025',
    description:
      'Built and deployed a full company website with React (TSX), PHP and MySQL, designing RESTful APIs and optimizing queries to cut load times.',
    tags: ['React', 'TypeScript', 'PHP', 'MySQL', 'REST APIs'],
  },
  {
    role: 'Frontend Web Developer Intern',
    company: 'The Pixel Company',
    location: 'Egypt · Remote',
    period: 'Aug 2024 — Sep 2024',
    description:
      'Designed and implemented responsive user interfaces with HTML, CSS and Bootstrap, and helped debug and optimize existing codebases.',
    tags: ['HTML', 'CSS', 'Bootstrap'],
  },
  {
    role: 'Web Developer Intern',
    company: 'Coding And Create',
    location: 'Zahle, Lebanon · Remote',
    period: 'Jun 2024 — Aug 2024',
    description:
      'Developed responsive front-end components in React.js and shipped mini-projects like a to-do app and a weather app while participating in code reviews.',
    tags: ['React.js', 'JavaScript', 'HTML', 'CSS'],
  },
]

export type Project = {
  title: string
  blurb: string
  tags: string[]
  href: string
  image: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'SKINMETRIC',
    blurb:
      'End-to-end AI skin analysis platform detecting 13 dermatological conditions from facial images, with a custom-trained YOLOv8m model, an AI dermatology assistant and personalized skincare guidance.',
    tags: ['Python', 'FastAPI', 'React', 'YOLOv8', 'OpenAI GPT-4o', 'Supabase'],
    href: 'https://github.com/Mohammad-Joumaa/Master_Thesis_PROJECT',
    image: '/images/project-skinmetric.png',
    featured: true,
  },
  {
    title: 'Traveling with Safer',
    blurb:
      'A 24/7 operational travel booking website that lets users book services without needing physical offices or staff.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'JSON'],
    href: 'https://github.com/Mohammad-Joumaa/Traveling-with-Safer',
    image: '/images/project-travel.png',
  },
  {
    title: 'Mobile Banking System',
    blurb:
      'A mobile banking app for account management, fund transfers and bill payments built natively for Android.',
    tags: ['Android Studio', 'Java', 'XML', 'MySQL'],
    href: 'https://github.com/Mohammad-Joumaa/Mobile_project',
    image: '/images/project-banking.png',
  },
  {
    title: 'Library Management System',
    blurb:
      'A management system for library catalogs, user accounts and administrative operations.',
    tags: ['PHP', 'HTML', 'CSS', 'MySQL', 'XAMPP'],
    href: 'https://github.com/Mohammad-Joumaa/Library_system',
    image: '/images/project-library.png',
  },
  {
    title: '7 Mini Projects in React.js',
    blurb:
      'A collection of React builds — including a brand page, task manager and e-commerce store — showcasing component-driven proficiency.',
    tags: ['React.js', 'TypeScript', 'JavaScript'],
    href: 'https://github.com/Mohammad-Joumaa/React-Mini',
    image: '/images/project-react.png',
  },
]

export const education = [
  {
    degree: 'M.Sc. Computer & Communication Engineering',
    school: 'Lebanese International University',
    period: 'Oct 2024 — Jul 2026',
  },
  {
    degree: 'B.Sc. Computer Engineering',
    school: 'Lebanese International University',
    period: 'Oct 2020 — Jun 2024',
  },
]

export const skillGroups = [
  {
    label: 'Languages',
    items: ['Java', 'Python', 'C / C++', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Libraries',
    items: ['React.js', 'Node.js', 'FastAPI', 'Tailwind CSS', 'Bootstrap', 'YOLOv8', 'OpenAI API'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'SQL Server'],
  },
  {
    label: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Linux', 'REST APIs', 'XAMPP'],
  },
]

export const focusAreas = [
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Vision',
  'Full-Stack Development',
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
]

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'French', level: 'Professional' },
]

// Full technology marquee — mirrors the "Technologies and Languages" list from the CV.
export const marqueeTech = [
  'Java',
  'Python',
  'C/C++',
  'JavaScript',
  'TypeScript',
  'HTML5',
  'CSS3',
  'React.js',
  'Node.js',
  'FastAPI',
  'Tailwind CSS',
  'Bootstrap',
  'YOLOv8',
  'OpenAI API',
  'PostgreSQL',
  'Supabase',
  'MySQL',
  'MongoDB',
  'SQL Server',
  'Git',
  'GitHub',
  'Linux',
  'REST APIs',
  'XAMPP',
  'JSON',
]