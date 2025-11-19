import React from 'react'
import { Card } from '../../components/common/Card'
import { Button } from '../../components/common/Button'
import { UniversityService } from '../../domain/services/UniversityService'
import { MapPin, Plus } from 'lucide-react'

export class UniversitiesPage extends React.Component {
  private readonly universityService: UniversityService

  constructor(props: object) {
    super(props)
    this.universityService = new UniversityService()
  }

  render() {
    const universities = this.universityService.getUniversities()

    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Universities</h1>
          <p className="text-gray-600">Explore schools and find the perfect match for your goals.</p>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <input
            type="search"
            placeholder="Search by name, major, or location..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <Button variant="outline">Filters</Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {universities.map((university) => (
            <Card key={university.id} hoverable>
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                  <img src={university.imageUrl} alt={university.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{university.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin size={14} />
                        <span>{university.country}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-medium">
                      {university.selectivityTier}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Acceptance Rate</div>
                      <div className="font-bold text-gray-900">{university.acceptanceRate}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Avg GPA</div>
                      <div className="font-bold text-gray-900">{university.avgGpa.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Avg SAT</div>
                      <div className="font-bold text-gray-900">{university.avgSat}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Tuition</div>
                      <div className="font-bold text-gray-900">${(university.tuition / 1000).toFixed(0)}k</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-gray-500">Top Majors:</span>
                    <div className="flex flex-wrap gap-1">
                      {university.majorsOffered.slice(0, 3).map((major) => (
                        <span key={major} className="px-2 py-0.5 rounded bg-gray-100 text-xs text-gray-700">
                          {major}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="primary">
                      <Plus size={14} className="inline mr-1" />
                      Add to Targets
                    </Button>
                    <Button size="sm" variant="outline">View Details</Button>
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
