export const layerOrder = ['interface', 'api', 'data', 'cloud']

// `sample` is a real-looking artifact from each layer, shown in the hero diagram.
// Class names are written out in full so Tailwind can detect them.
export const layers = {
  interface: {
    label: 'Interface',
    sample: '<ProjectGrid />',
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    band: 'bg-interface',
    text: 'text-ink',
  },
  api: {
    label: 'API',
    sample: 'GET /api/projects',
    tools: ['Java', 'Spring Boot', 'Node.js', 'Express'],
    band: 'bg-api',
    text: 'text-white',
  },
  data: {
    label: 'Data',
    sample: 'SELECT * FROM projects',
    tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'],
    band: 'bg-data',
    text: 'text-white',
  },
  cloud: {
    label: 'Cloud',
    sample: 'git push → deploy',
    tools: ['AWS', 'GCP', 'Docker', 'GitHub Actions'],
    band: 'bg-cloud',
    text: 'text-white',
  },
}
