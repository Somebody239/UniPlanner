import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { DashboardViewModel } from '../../domain/viewModels/DashboardViewModel'
import { GraduationCap, Award, ArrowRight, BookOpen } from 'lucide-react'

interface DashboardPageState {
  loading: boolean
}

export class DashboardPage extends React.Component<object, DashboardPageState> {
  private readonly viewModel: DashboardViewModel

  constructor(props: object) {
    super(props)
    this.state = { loading: true }
    this.viewModel = new DashboardViewModel()
  }

  componentDidMount() {
    this.setState({ loading: false })
  }

  render() {
    const { loading } = this.state

    if (loading) {
      return <div className="text-center py-20 text-gray-500">Loading dashboard...</div>
    }

    const userProfile = this.viewModel.getUserProfile()
    const academicSummary = this.viewModel.getAcademicSummary()
    const recentCourses = this.viewModel.getRecentCourses()
    const insights = this.viewModel.getInsights()
    const topMatchInsights = this.viewModel.getMatchInsights(3)

    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userProfile.name}</h1>
          <p className="text-gray-600">Here's your current standing and what to focus on next.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
                <GraduationCap className="text-primary-600" size={24} />
              </div>
              <span className="text-xs text-gray-500">Current</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{academicSummary.gpa.toFixed(2)}</h3>
            <p className="text-sm text-gray-600 mb-4">Cumulative GPA</p>
            <ProgressBar value={userProfile.progressTowardGpaGoal * 100} color="primary" />
            <div className="mt-2 text-sm text-gray-500">Target: {academicSummary.targetGpa}</div>
          </Card>

          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary-100 flex items-center justify-center">
                <BookOpen className="text-secondary-600" size={24} />
              </div>
              <span className="text-xs text-gray-500">This Year</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{academicSummary.apCourses}</h3>
            <p className="text-sm text-gray-600 mb-4">AP Courses Completed</p>
            <div className="text-sm text-gray-500">Honors: {academicSummary.honorsCourses}</div>
          </Card>

          <Card>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-accent-100 flex items-center justify-center">
                <Award className="text-accent-600" size={24} />
              </div>
              <span className="text-xs text-gray-500">Profile</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{userProfile.profileCompletion}%</h3>
            <p className="text-sm text-gray-600 mb-4">Completion</p>
            <ProgressBar value={userProfile.profileCompletion} color="warning" />
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Courses</h2>
              <Link to="/portfolio" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-3">
              {recentCourses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{course.name}</h4>
                    <p className="text-sm text-gray-500">{course.semester} {course.year}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">{course.grade}%</div>
                    <div className="text-sm text-gray-500">{course.letterGrade}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Target Universities</h2>
              <Link to="/targets" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {topMatchInsights.map((insight) => (
                <div key={insight.university.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                      <img src={insight.university.imageUrl} alt={insight.university.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{insight.university.name}</h4>
                      <p className="text-xs text-gray-500">{insight.university.selectivityTier}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${insight.matchScore >= 80 ? 'text-emerald-600' : insight.matchScore >= 60 ? 'text-amber-600' : 'text-gray-900'}`}>
                      {insight.matchScore}%
                    </div>
                    <div className="text-xs text-gray-500">Match</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Application Strength Areas</h2>
            <Link to="/recommendations" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
              View Details <ArrowRight size={16} />
            </Link>
          </div>
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight.id}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{insight.title}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      {insight.metrics[0].value} → {insight.metrics[1].value}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      insight.priority === 'high' ? 'bg-red-100 text-red-700' :
                      insight.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {insight.priority}
                    </span>
                  </div>
                </div>
                <ProgressBar
                  value={(Number(insight.metrics[0].value) / Number(insight.metrics[1].value)) * 100}
                  color={insight.priority === 'high' ? 'warning' : 'primary'}
                />
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  }
}
