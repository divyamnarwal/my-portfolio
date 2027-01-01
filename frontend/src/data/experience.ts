import type { Experience } from './types'

export const experience: readonly Experience[] = [
  {
    role: 'Machine Learning Intern',
    company: 'TransGraph Consulting Pvt. Ltd.',
    location: 'Hyderabad',
    period: 'May–Jul 2026',
    highlights: [
      'Predicted superconductor critical temperature from 81 features across 21,263 samples; Random Forest reached R² 0.91 on unseen data.',
      'Built a logistic regression diabetes classifier (78% accuracy, 0.83 ROC AUC).',
      'Compared linear regression and Random Forest for used-car prices.',
      'Forecasted retail sales with XGBoost and bike-share demand with SARIMAX.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'XGBoost',
      'Statsmodels',
      'Matplotlib',
      'Seaborn',
    ],
  },
]
