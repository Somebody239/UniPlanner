import { RecommendationService, RecommendationInsight } from '../services/RecommendationService'
import { PortfolioService } from '../services/PortfolioService'

export class RecommendationsViewModel {
  private readonly recommendationService: RecommendationService
  private readonly portfolioService: PortfolioService

  constructor() {
    this.recommendationService = new RecommendationService()
    this.portfolioService = new PortfolioService()
  }

  public getInsights(): RecommendationInsight[] {
    const strengths = this.portfolioService.getCategoryStrengths()
    return this.recommendationService.buildInsights(strengths)
  }

  public getHighPriority(): RecommendationInsight[] {
    return this.getInsights().filter((insight) => insight.priority === 'high')
  }

  public getMediumPriority(): RecommendationInsight[] {
    return this.getInsights().filter((insight) => insight.priority === 'medium')
  }

  public getLowPriority(): RecommendationInsight[] {
    return this.getInsights().filter((insight) => insight.priority === 'low')
  }
}
