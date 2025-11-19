import React from 'react'
import { Card } from '../../components/common/Card'
import { UniversityService } from '../../domain/services/UniversityService'
import { PortfolioService } from '../../domain/services/PortfolioService'
import { Target, TrendingUp, AlertTriangle } from 'lucide-react'
import { ProgressBar } from '../../components/common/ProgressBar'

export class TargetsPage extends React.Component {
  private readonly universityService: UniversityService
  private readonly portfolioService: PortfolioService

  constructor(props: object) {
    super(props)
    this.universityService = new UniversityService()
    this.portfolioService = new PortfolioService()
  }

  render() {
    const user = this.portfolioService.getUserProfile()
    const matchInsights = this.universityService.getMatchInsights(user)

    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Target Universities</h1>
          <p className="text-gray-600">Understand your current standing against each target school.</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {matchInsights.map((insight) => (
            <Card key={insight.university.id}>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                    <img src={insight.university.imageUrl} alt={insight.university.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{insight.university.name}</h2>
                        <p className="text-sm text-gray-500">{insight.university.selectivityTier}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-3xl font-bold ${insight.matchScore >= 80 ? 'text-emerald-600' : insight.matchScore >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                          {insight.matchScore}%
                        </div>
                        <p className="text-xs text-gray-500">Match strength</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 text-sm">
                      <Target size={16} /> GPA Alignment
                    </div>
                    <ProgressBar value={Math.max(0, (1 - insight.gpaGap) * 100)} />
                    <p className="text-xs text-gray-500 mt-2">
                      Gap: {insight.gpaGap >= 0 ? '+' : ''}{insight.gpaGap.toFixed(2)} GPA points
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 text-sm">
                      <TrendingUp size={16} /> Testing Alignment
                    </div>
                    <ProgressBar value={Math.max(0, (1 - insight.testingGap) * 100)} color="secondary" />
                    <p className="text-xs text-gray-500 mt-2">
                      Gap: {Math.round(insight.testingGap * 1600)} SAT points
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2 text-gray-600 text-sm">
                      <AlertTriangle size={16} /> Narrative Alignment
                    </div>
                    <ProgressBar value={Math.max(0, (1 - insight.narrativeGap * 4) * 100)} color="warning" />
                    <p className="text-xs text-gray-500 mt-2">Focus on storytelling and impact evidence.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Recommended Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    {insight.recommendedActions.map((action) => (
                      <span key={action} className="px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm">
                        {action}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }
}
