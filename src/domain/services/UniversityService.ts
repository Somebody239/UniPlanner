import { University } from '../models/University'
import { UserProfile } from '../models/User'

export interface UniversityMatchInsight {
  university: University
  matchScore: number
  gpaGap: number
  testingGap: number
  narrativeGap: number
  recommendedActions: string[]
}

export class UniversityService {
  private readonly universities: University[]

  constructor() {
    this.universities = [
      new University({
        id: 'uni-1',
        name: 'Stanford University',
        country: 'United States',
        imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=60',
        avgGpa: 3.95,
        avgSat: 1530,
        avgAct: 35,
        acceptanceRate: 4,
        majorsOffered: ['Computer Engineering', 'Symbolic Systems', 'Electrical Engineering'],
        extracurricularExpectations: {
          leadership: 'Sustained leadership across multiple organizations',
          community: 'Demonstrated community scale impact',
        },
        tuition: 60484,
        createdAt: new Date('2024-01-01'),
      }),
      new University({
        id: 'uni-2',
        name: 'Georgia Tech',
        country: 'United States',
        imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=60',
        avgGpa: 3.85,
        avgSat: 1470,
        avgAct: 33,
        acceptanceRate: 16,
        majorsOffered: ['Computer Engineering', 'Aerospace Engineering', 'Industrial Design'],
        extracurricularExpectations: {
          leadership: 'Depth in engineering clubs or competitions',
        },
        tuition: 34688,
        createdAt: new Date('2024-01-01'),
      }),
      new University({
        id: 'uni-3',
        name: 'University of Washington',
        country: 'United States',
        imageUrl: 'https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=800&q=60',
        avgGpa: 3.78,
        avgSat: 1380,
        avgAct: 31,
        acceptanceRate: 48,
        majorsOffered: ['Computer Science', 'Human Centered Design', 'Business'],
        extracurricularExpectations: {
          leadership: 'Regional impact or school leadership roles',
        },
        tuition: 39114,
        createdAt: new Date('2024-01-01'),
      }),
    ]
  }

  public getUniversities(): University[] {
    return [...this.universities]
  }

  public getHighlightedUniversities(limit = 4): University[] {
    return this.getUniversities().slice(0, limit)
  }

  public getMatchInsights(userProfile: UserProfile): UniversityMatchInsight[] {
    return this.universities.map((university) => {
      const gpaGap = Number((university.avgGpa - userProfile.gpa).toFixed(2))
      const testingGap = Number(((university.avgSat - 1510) / 1600).toFixed(2))
      const narrativeGap = userProfile.growthAreas.includes('Niche research experience') ? 0.12 : 0.05
      const baseScore = 92 - gpaGap * 10 - testingGap * 60 - narrativeGap * 50
      const matchScore = Math.max(40, Math.min(99, Math.round(baseScore)))

      return {
        university,
        matchScore,
        gpaGap,
        testingGap,
        narrativeGap,
        recommendedActions: this.buildRecommendations(gpaGap, testingGap, narrativeGap),
      }
    })
  }

  private buildRecommendations(gpaGap: number, testingGap: number, narrativeGap: number): string[] {
    const recommendations: string[] = []

    if (gpaGap > 0.05) {
      recommendations.push('Prioritize AP/IB course grades to target a 3.9+ cumulative GPA.')
    }

    if (testingGap > 0.05) {
      recommendations.push('Plan one more SAT sitting focusing on reading comprehension drills.')
    }

    if (narrativeGap > 0.1) {
      recommendations.push('Document unique impact stories to differentiate your engineering narrative.')
    }

    if (recommendations.length === 0) {
      recommendations.push('Maintain momentum and capture your leadership outcomes in applications.')
    }

    return recommendations
  }
}
