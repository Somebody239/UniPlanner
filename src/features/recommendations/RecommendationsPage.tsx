import React from 'react'
import { Card } from '../../components/common/Card'
import { RecommendationService } from '../../domain/services/RecommendationService'
import { PortfolioService } from '../../domain/services/PortfolioService'
import { Lightbulb, AlertCircle, CheckCircle } from 'lucide-react'

export class RecommendationsPage extends React.Component {
  private readonly recommendationService: RecommendationService
  private readonly portfolioService: PortfolioService

  constructor(props: object) {
    super(props)
    this.recommendationService = new RecommendationService()
    this.portfolioService = new PortfolioService()
  }

  render() {
    const strengths = this.portfolioService.getCategoryStrengths()
    const insights = this.recommendationService.buildInsights(strengths)
    const highPriority = insights.filter((i) => i.priority === 'high')
    const mediumPriority = insights.filter((i) => i.priority === 'medium')
    const lowPriority = insights.filter((i) => i.priority === 'low')

    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Recommendations</h1>
          <p className="text-gray-600">AI-powered insights to strengthen your university applications.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">High Priority</h3>
              <AlertCircle className="text-red-500" size={20} />
            </div>
            <div className="text-3xl font-bold text-gray-900">{highPriority.length}</div>
            <p className="text-sm text-gray-500 mt-1">Actions needed</p>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Medium Priority</h3>
              <Lightbulb className="text-amber-500" size={20} />
            </div>
            <div className="text-3xl font-bold text-gray-900">{mediumPriority.length}</div>
            <p className="text-sm text-gray-500 mt-1">Recommended improvements</p>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">On Track</h3>
              <CheckCircle className="text-emerald-500" size={20} />
            </div>
            <div className="text-3xl font-bold text-gray-900">{lowPriority.length}</div>
            <p className="text-sm text-gray-500 mt-1">Maintain momentum</p>
          </Card>
        </div>

        {highPriority.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">High Priority Actions</h2>
            <div className="space-y-4">
              {highPriority.map((insight) => (
                <Card key={insight.id} className="border-l-4 border-red-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{insight.title}</h3>
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-medium">
                          High Priority
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{insight.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        {insight.metrics.map((metric) => (
                          <div key={metric.label}>
                            <span className="text-gray-500">{metric.label}:</span>
                            <span className="ml-1 font-medium text-gray-900">{metric.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {mediumPriority.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Medium Priority Improvements</h2>
            <div className="space-y-4">
              {mediumPriority.map((insight) => (
                <Card key={insight.id} className="border-l-4 border-amber-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{insight.title}</h3>
                        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                          Medium Priority
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{insight.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        {insight.metrics.map((metric) => (
                          <div key={metric.label}>
                            <span className="text-gray-500">{metric.label}:</span>
                            <span className="ml-1 font-medium text-gray-900">{metric.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {lowPriority.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Areas on Track</h2>
            <div className="space-y-4">
              {lowPriority.map((insight) => (
                <Card key={insight.id} className="border-l-4 border-emerald-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{insight.title}</h3>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
                          On Track
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{insight.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        {insight.metrics.map((metric) => (
                          <div key={metric.label}>
                            <span className="text-gray-500">{metric.label}:</span>
                            <span className="ml-1 font-medium text-gray-900">{metric.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }
}
