// Descriptions state only what is verified. Problem, architecture, challenges, and lessons
// stay hidden on the live site until you fill them in.
export const projects = [
  {
    slug: 'work-management-website',
    title: 'Work Management Website',
    context: 'Academic',
    summary: 'A full-stack work management website built on the MERN stack with REST APIs.',
    layers: ['interface', 'api', 'data'],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs'],
    featured: true,
    features: ['React frontend backed by an Express and Node.js REST API', 'MongoDB data storage'],
    pending: ['Add the GitHub link, problem statement, key features, architecture, and challenges.'],
  },
  {
    slug: 'cloud-native-web-application',
    title: 'Cloud-Native Web Application',
    context: 'Academic',
    period: 'Jan 2024 – Apr 2024',
    summary:
      'A web application on Google Cloud with a Node.js API, PostgreSQL, infrastructure defined in Terraform, and CI/CD through GitHub Actions.',
    layers: ['api', 'data', 'cloud'],
    stack: ['Node.js', 'PostgreSQL', 'GCP', 'Terraform', 'GitHub Actions'],
    featured: true,
    features: [
      'Node.js API with a PostgreSQL database',
      'Cloud infrastructure provisioned with Terraform',
      'Automated build and deployment with GitHub Actions',
    ],
    pending: ['Add the GitHub link, architecture overview, and the specific GCP services used.'],
  },
  {
    slug: 'smart-airline-management-system',
    title: 'Smart Airline Management System',
    context: 'Academic',
    summary: 'An object-oriented airline management system in Java, structured around more than 12 Gang of Four design patterns.',
    layers: ['api'],
    stack: ['Java', 'Object-oriented design', 'Design patterns'],
    featured: true,
    features: ['Applies 12+ Gang of Four design patterns'],
    pending: [
      'Confirm which stack layers this project touches (only API is marked).',
      'List the main design patterns and where each is used; add the GitHub link.',
    ],
  },
  {
    slug: 'dineease',
    title: 'DineEase',
    context: 'Academic',
    summary: 'A dining application focused on relational database design and SQL.',
    layers: ['data'],
    stack: ['SQL'],
    features: [],
    pending: ['Confirm the description, database engine, stack layers, and GitHub link.'],
  },
  {
    slug: 'irctc-website-redesign',
    title: 'IRCTC Website Redesign',
    context: 'Academic',
    summary:
      'A UX redesign of India’s railway booking website, prototyped in Figma with components documented in Storybook.',
    layers: ['interface'],
    stack: ['Figma', 'Storybook', 'UX design'],
    features: [],
    pending: ['Add screens, the design process, and a link to the Figma file or Storybook.'],
  },
  {
    slug: 'linux-system-administration',
    title: 'Linux System Administration and Infrastructure',
    context: 'Academic',
    period: 'Sep 2024 – Dec 2024',
    summary:
      'Hands-on Linux infrastructure work on Ubuntu 22.04 and VMware vSphere, covering web servers, SSL, secure access, networking, and containers.',
    layers: ['data', 'cloud'],
    stack: ['Ubuntu 22.04', 'VMware vSphere', 'Apache', 'SSL', 'SSH', 'Wireshark', 'Docker', 'MySQL'],
    features: [
      'Configured Apache with SSL',
      'Set up SSH tunneling and CGI',
      'Analyzed network traffic with Wireshark',
      'Ran MySQL in Docker containers',
    ],
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
