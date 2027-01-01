export interface ResumeLink {
  label: string
  url: string
}

export interface Profile {
  name: string
  summary: string
  seeking: string
  focus: string
  resume: ResumeLink
}

export interface Contact {
  email: string
  github: string
  linkedin: string
  leetcode: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface TechGroup {
  label: string
  items: readonly string[]
}

export interface Project {
  category: string
  caseStudy?: {
    problem: string
    approach: string
    features: readonly string[]
    architecture: readonly string[]
    future: string
  }
  preview: { src: string; alt: string; caption: string }
  slug: string
  title: string
  role: string
  description: string
  highlights: readonly string[]
  engineeringPoint: string
  stack: readonly TechGroup[]
  links: readonly ProjectLink[]
  liveUrl?: string
}

export interface Experience {
  role: string
  company: string
  location: string
  period: string
  technologies: readonly string[]
  highlights: readonly string[]
}

export interface EducationScore {
  value: number
  scale: 'CGPA' | 'Percentage'
}

export interface EducationEntry {
  qualification: string
  institution: string
  startYear: number
  endYear: number
  score?: EducationScore
}

export interface SkillGroup {
  category: string
  items: readonly string[]
}

export interface Certification {
  issuer: string
  title: string
  note?: string
  link?: string
}
