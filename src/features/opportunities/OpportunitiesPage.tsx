import React from 'react'
import { Card } from '../../components/common/Card'
import { OpportunityService } from '../../domain/services/OpportunityService'
import { Button } from '../../components/common/Button'
import { ExternalLink } from 'lucide-react'

export class OpportunitiesPage extends React.Component {
  private readonly opportunityService: OpportunityService

  constructor(props: object) {
    super(props)
    this.opportunityService = new OpportunityService()
  }

  render() {
    const opportunities = this.opportunityService.getOpportunities()

    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Opportunities</h1>
          <p className="text-gray-600">Discover programs, internships, and scholarships tailored to your goals.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {opportunities.map((opportunity) => (
            <Card key={opportunity.id} hoverable>
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                  {opportunity.imageUrl ? (
                    <img src={opportunity.imageUrl} alt={opportunity.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gray-100" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{opportunity.title}</h3>
                  {opportunity.description && <p className="text-sm text-gray-600 mb-3">{opportunity.description}</p>}
                  {opportunity.eligibility && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {Object.entries(opportunity.eligibility).map(([key, value]) => (
                        <span key={key} className="px-3 py-1 rounded-full bg-gray-100 text-xs text-gray-700">
                          {key}: {String(value)}
                        </span>
                      ))}
                    </div>
                  )}
                  {opportunity.link && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(opportunity.link!, '_blank')}
                    >
                      Learn More
                      <ExternalLink className="inline ml-2" size={14} />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }
}
