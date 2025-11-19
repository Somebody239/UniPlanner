import { PortfolioService } from '../services/PortfolioService'
import { RecommendationService } from '../services/RecommendationService'
import { UniversityService, UniversityMatchInsight } from '../services/UniversityService'
import { UserProfile } from '../models/User'
import { AcademicSummary, CategoryStrength } from '../services/PortfolioService'
import { Course } from '../models/Course'
import { RecommendationInsight } from '../services/RecommendationService'

export class DashboardViewModel {
  private readonly portfolioService: PortfolioService
  private readonly universityService: UniversityService
  private readonly recommendationService: RecommendationService

  constructor() {
    this.portfolioService = new PortfolioService()
    this.universityService = new UniversityService()
    this.recommendationService = new RecommendationService()
  }

  public getUserProfile(): UserProfile {
    return this.portfolioService.getUserProfile()
  }

  public getAcademicSummary(): AcademicSummary {
    return this.portfolioService.getAcademicSummary()
  }

  public getRecentCourses(limit = 4): Course[] {
    return this.portfolioService.getRecentCourses(limit)
  }

  public getStrengths(): CategoryStrength[] {
    return this.portfolioService.getCategoryStrengths()
  }

  public getInsights(): RecommendationInsight[] {
    const strengths = this.getStrengths()
    return this.recommendationService.buildInsights(strengths)
  }

  public getMatchInsights(limit = 3): UniversityMatchInsight[] {
    const userProfile = this.getUserProfile()
    return this.universityService.getMatchInsights(userProfile).slice(0, limit)
  }
}
