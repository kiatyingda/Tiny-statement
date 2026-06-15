// Edit this file to update what shows up on the site.
// Anything marked PLACEHOLDER is a stand-in — swap it for your own work.

export interface DesignWork {
  title: string
  description: string
  year: string
  tags: string[]
  link?: string
}

export interface Project {
  name: string
  description: string
  link: string
  tags: string[]
}

export interface Writing {
  title: string
  date: string
  excerpt: string
  link: string
}

export const profile = {
  name: 'Yingda',
  title: 'Product Designer',
  tagline: 'I design products, vibe-code side projects, and write about both.',
  bio: 'I spend my days designing products and my evenings building small tools and writing about what I learn along the way.',
  email: 'kiat.yingda@gmail.com',
  social: {
    github: 'https://github.com/kiatyingda',
    twitter: '', // add your X / Twitter link, or leave blank to hide
  },
}

export const designWorks: DesignWork[] = [
  {
    title: 'PLACEHOLDER — Project title',
    description:
      'Short description of the project: the problem, your role, and the outcome. One or two sentences.',
    year: '2026',
    tags: ['Product Design', 'UI/UX'],
    link: '#',
  },
  {
    title: 'PLACEHOLDER — Project title',
    description:
      'Short description of the project: the problem, your role, and the outcome. One or two sentences.',
    year: '2025',
    tags: ['Branding', 'Design System'],
    link: '#',
  },
  {
    title: 'PLACEHOLDER — Project title',
    description:
      'Short description of the project: the problem, your role, and the outcome. One or two sentences.',
    year: '2025',
    tags: ['Mobile', 'Prototyping'],
    link: '#',
  },
]

export const projects: Project[] = [
  {
    name: 'StatementClean',
    description:
      'Convert bank statement PDFs and images into clean, editable spreadsheets — all processing happens locally in the browser.',
    link: 'https://github.com/kiatyingda/Tiny-statement',
    tags: ['React', 'TypeScript'],
  },
  {
    name: 'Globe Music',
    description:
      "Geo-social music discovery — an orthographic globe showing what's playing right now, everywhere.",
    link: 'https://github.com/kiatyingda/globe-music',
    tags: ['JavaScript'],
  },
  {
    name: 'Life-line',
    description: 'Cherish every day — a small personal project. PLACEHOLDER: replace with a real description.',
    link: 'https://github.com/kiatyingda/Life-line',
    tags: ['TypeScript'],
  },
]

export const writings: Writing[] = [
  {
    title: 'PLACEHOLDER — Post title',
    date: '2026',
    excerpt: 'A short summary or excerpt of the post goes here.',
    link: '#',
  },
  {
    title: 'PLACEHOLDER — Post title',
    date: '2026',
    excerpt: 'A short summary or excerpt of the post goes here.',
    link: '#',
  },
  {
    title: 'PLACEHOLDER — Post title',
    date: '2025',
    excerpt: 'A short summary or excerpt of the post goes here.',
    link: '#',
  },
]
