import type { SkillGroup } from './types'

export const skills: readonly SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Machine Learning',
    items: [
      'Scikit-learn',
      'XGBoost',
      'Statsmodels',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    category: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Maven', 'Postman'],
  },
]
