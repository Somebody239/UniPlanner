import React from 'react'
import { Card } from '../../components/common/Card'
import { PortfolioViewModel, PortfolioTab } from '../../domain/viewModels/PortfolioViewModel'
import { BookOpen, Award, Target, TrendingUp, Plus } from 'lucide-react'
import { Button } from '../../components/common/Button'

interface PortfolioPageState {
  activeTab: PortfolioTab
}

export class PortfolioPage extends React.Component<object, PortfolioPageState> {
  private readonly viewModel: PortfolioViewModel

  constructor(props: object) {
    super(props)
    this.state = { activeTab: 'courses' }
    this.viewModel = new PortfolioViewModel()
  }

  private handleTabChange(tab: PortfolioTab) {
    this.setState({ activeTab: tab })
  }

  render() {
    const { activeTab } = this.state
    const courses = this.viewModel.getCourses()
    const scores = this.viewModel.getScores()
    const extracurriculars = this.viewModel.getExtracurriculars()
    const achievements = this.viewModel.getAchievements()
    const tabCounts = this.viewModel.getTabCounts()

    const tabs = [
      { id: 'courses' as const, label: 'Courses & Grades', icon: <BookOpen size={18} />, count: tabCounts.courses },
      { id: 'scores' as const, label: 'Test Scores', icon: <Target size={18} />, count: tabCounts.scores },
      { id: 'extracurriculars' as const, label: 'Activities', icon: <TrendingUp size={18} />, count: tabCounts.extracurriculars },
      { id: 'achievements' as const, label: 'Awards', icon: <Award size={18} />, count: tabCounts.achievements },
    ]

    return (
      <div>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Portfolio</h1>
            <p className="text-gray-600">Track and showcase your academic achievements and activities.</p>
          </div>
          <Button variant="primary">
            <Plus size={18} className="inline mr-2" />
            Add Entry
          </Button>
        </div>

        <div className="mb-6">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => this.handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-primary-600 text-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon}
                {tab.label}
                <span className="ml-1 px-2 py-0.5 rounded-full bg-gray-100 text-xs text-gray-600">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => (
                <Card key={course.id} hoverable>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{course.name}</h3>
                      <p className="text-sm text-gray-500">{course.semester} {course.year}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-600">{course.grade}%</div>
                      <div className="text-sm text-gray-500">{course.letterGrade}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'scores' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scores.map((score) => (
                <Card key={score.id} hoverable>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{score.testType}</h3>
                      <p className="text-sm text-gray-500">
                        {score.dateTaken ? new Date(score.dateTaken).toLocaleDateString() : 'Date not specified'}
                      </p>
                    </div>
                    <div className="text-2xl font-bold text-secondary-600">{score.score}</div>
                  </div>
                  {score.sectionScores && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(score.sectionScores).map(([section, sectionScore]) => (
                          <div key={section}>
                            <div className="text-xs text-gray-500">{section}</div>
                            <div className="font-bold text-gray-900">{sectionScore}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'extracurriculars' && (
            <div className="space-y-4">
              {extracurriculars.map((activity) => (
                <Card key={activity.id} hoverable>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-gray-900 text-lg">{activity.title}</h3>
                        <span className="px-3 py-1 rounded-full bg-secondary-100 text-secondary-700 text-xs font-medium">
                          {activity.level}
                        </span>
                      </div>
                      {activity.description && (
                        <p className="text-gray-600 mb-3">{activity.description}</p>
                      )}
                      <div className="flex items-center gap-6 text-sm text-gray-500">
                        <div>
                          <span className="font-medium text-gray-700">{activity.hoursPerWeek}</span> hrs/week
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">{activity.yearsParticipated}</span> years
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">{activity.totalHours.toLocaleString()}</span> total hrs
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <Card key={achievement.id} hoverable>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0">
                      <Award className="text-accent-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
                      {achievement.description && (
                        <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                      )}
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        {achievement.category && (
                          <span className="px-2 py-1 rounded bg-gray-100">{achievement.category}</span>
                        )}
                        {achievement.awardedBy && (
                          <span>{achievement.awardedBy}</span>
                        )}
                        {achievement.dateAwarded && (
                          <span>{new Date(achievement.dateAwarded).getFullYear()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }
}
