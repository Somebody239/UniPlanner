import { Recommendation } from '../models/Recommendation'
import { CategoryStrength } from './PortfolioService'

export interface RecommendationInsight {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  relatedArea: string
  metrics: Array<{ label: string; value: string }>
}

export class RecommendationService {
  private readonly recommendations: Recommendation[]

  constructor() {
    this.recommendations = [
      new Recommendation({
        id: 'rec-1',
        userId: 'user-1',
        type: 'gpa',
        source: 'AI Academic Coach',
        recommendation: 'Focus on maintaining A-range grades in AP Physics and Calculus to push your core STEM GPA closer to 3.9.',
        priority: 'high',
        createdAt: new Date('2024-10-01'),
      }),
      new Recommendation({
        id: 'rec-2',
        userId: 'user-1',
        type: 'extracurricular',
        source: 'Leadership Insights',
        recommendation: 'Document the mentorship impact of your robotics program to highlight community outcomes.',
        priority: 'medium',
        createdAt: new Date('2024-10-05'),
      }),
      new Recommendation({
        id: 'rec-3',
        userId: 'user-1',
        type: 'achievement',
        source: 'Scholarship Scout',
        recommendation: 'Nominate your NASA award for national youth innovation grants to strengthen scholarship leverage.',
        priority: 'medium',
        createdAt: new Date('2024-09-20'),
      }),
    ]
  }

  public getRecommendations(): Recommendation[] {
    return [...this.recommendations]
  }

  public buildInsights(strengths: CategoryStrength[]): RecommendationInsight[] {
    return strengths.map((strength) => {
      const gap = Math.max(0, strength.target - strength.current)
      const priority: RecommendationInsight['priority'] = gap > 8 ? 'high' : gap > 4 ? 'medium' : 'low'
      const actions: Record<string, string> = {
        academics: 'Schedule weekly grade reflections with your AP teachers and refresh study sprints.',
        extracurriculars: 'Scale your leadership story by capturing qualitative impact from mentees.',
        testing: 'Use mixed-timing practice to push reading score beyond 750.',
        personal: 'Translate your community values into narrative themes for personal statements.',
      }

      return {
        id: `${strength.label}-${strength.emphasis}`,
        title: strength.label,
        description: actions[strength.emphasis],
        priority,
        relatedArea: strength.emphasis,
        metrics: [
          { label: 'Current Index', value: `${strength.current}` },
          { label: 'Target', value: `${strength.target}` },
          { label: 'Gap', value: `${gap}` },
        ],
      }
    })
  }
}
