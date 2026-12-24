export type ProjectStatus = 'complete' | 'in-progress'

export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  slug: string
  title: string
  summary: string
  tools: string[]
  status: ProjectStatus
  statusLabel?: string
  images: ProjectImage[]
  screenshotPlaceholder: 'default' | 'coming-soon'
  description: string
  process: {
    goal: string
    whatIDid: string
    whatILearned: string
  }
  liveUrl?: string
  sourceUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'ai-study-companion',
    title: 'AI Study Companion',
    summary:
      "MSc dissertation prototype, a web app that analyses high school students' assessment performance and gives learning support.",
    tools: ['React', 'Express', 'Tailwind CSS', 'OpenAI API', 'MongoDB'],
    status: 'complete',
    images: [],
    screenshotPlaceholder: 'default',
    description:
      "MSc dissertation prototype, a web app that analyses high school students' assessment performance and gives learning support.",
    process: {
      goal: 'Details coming soon.',
      whatIDid: 'Details coming soon.',
      whatILearned: 'Details coming soon.',
    },
  },
  {
    slug: 'document-references-tracker',
    title: 'Document References Tracker',
    summary: 'Details coming soon.',
    tools: [],
    status: 'in-progress',
    statusLabel: 'In progress · open to contributions',
    images: [],
    screenshotPlaceholder: 'coming-soon',
    description: 'Details coming soon.',
    process: {
      goal: 'Details coming soon.',
      whatIDid: 'Details coming soon.',
      whatILearned: 'Details coming soon.',
    },
  },
]
