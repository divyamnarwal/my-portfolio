import type { EducationEntry } from './types'

export const education: readonly EducationEntry[] = [
  {
    qualification: 'B.Tech CSE (AIML)',
    institution: 'Manipal University Jaipur',
    startYear: 2023,
    endYear: 2027,
    score: {
      value: 8.7,
      scale: 'CGPA',
    },
  },
  {
    qualification: 'Senior Secondary',
    institution: 'Bharat Mata Bal Mandir',
    startYear: 2021,
    endYear: 2023,
  },
  {
    qualification: 'Secondary',
    institution: 'Hindu Vidya Peeth',
    startYear: 2019,
    endYear: 2021,
  },
]
