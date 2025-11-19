import { PortfolioService } from '../services/PortfolioService'
import { UniversityService, UniversityMatchInsight } from '../services/UniversityService'

export class TargetsViewModel {
  private readonly portfolioService: PortfolioService
  private readonly universityService: UniversityService

  constructor() {
    this.portfolioService = new PortfolioService()
    this.universityService = new UniversityService()
  }

  public getMatchInsights(): UniversityMatchInsight[] {
    const userProfile = this.portfolioService.getUserProfile()
    return this.universityService.getMatchInsights(userProfile)
  }
}
