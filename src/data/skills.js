export const skillGroups = [
  { id: 'languages', label: 'Languages', skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'] },
  { id: 'frontend', label: 'Frontend', skills: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { id: 'backend', label: 'Backend', skills: ['Spring Boot', 'Spring MVC', 'Hibernate/JPA', 'Node.js', 'Express.js', 'REST APIs', 'JWT'] },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle SQL', 'Microsoft SQL Server'],
  },
  { id: 'cloud', label: 'Cloud and DevOps', skills: ['AWS', 'GCP', 'Docker', 'Terraform', 'GitHub Actions', 'Jenkins', 'Git'] },
  { id: 'testing', label: 'Testing', skills: ['JUnit', 'Mockito', 'REST Assured', 'Vitest'] },
  { id: 'ai', label: 'AI integration', skills: ['OpenAI API', 'Prompt engineering'] },
  { id: 'tools', label: 'Developer tools', skills: ['GitHub', 'VS Code', 'IntelliJ IDEA', 'Postman', 'Figma'] },
]

/** Shown on the résumé page */
export const featuredSkills = ['Java', 'Spring Boot', 'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'GCP', 'Docker']

/** The two auto-scrolling rows of skill logos */
export const marqueeRows = [
  ['Java', 'Spring Boot', 'Hibernate/JPA', 'React', 'Next.js', 'Angular', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST APIs'],
  ['PostgreSQL', 'MySQL', 'MongoDB', 'Microsoft SQL Server', 'AWS', 'GCP', 'Docker', 'Terraform', 'GitHub Actions', 'Jenkins', 'Git', 'JUnit', 'Vitest', 'Postman'],
]
