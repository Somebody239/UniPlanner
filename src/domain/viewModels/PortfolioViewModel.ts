import { PortfolioService } from '../services/PortfolioService'
import { Course } from '../models/Course'
import { StandardizedScore } from '../models/Score'
import { Extracurricular } from '../models/Extracurricular'
import { Achievement } from '../models/Achievement'

export type PortfolioTab = 'courses' | 'scores' | 'extracurriculars' | 'achievements'

export class PortfolioViewModel {
  private readonly service: PortfolioService

  constructor() {
    this.service = new PortfolioService()
  }

  public getCourses(): Course[] {
    return this.service.getCourses()
  }

  public getScores(): StandardizedScore[] {
    return this.service.getStandardizedScores()
  }

  public getExtracurriculars(): Extracurricular[] {
    return this.service.getExtracurriculars()
  }

  public getAchievements(): Achievement[] {
    return this.service.getAchievements()
  }

  public getTabCounts(): Record<PortfolioTab, number> {
    return {
      courses: this.getCourses().length,
      scores: this.getScores().length,
      extracurriculars: this.getExtracurriculars().length,
      achievements: this.getAchievements().length,
    }
  }
}
