import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { GraduationCap, Target, TrendingUp, Lightbulb, Shield, Users } from 'lucide-react'

export class LandingPage extends React.Component {
  render() {
    return (
      <div className="min-h-screen bg-white">
        <nav className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="text-primary-600" size={32} />
              <span className="text-2xl font-bold text-primary-600">UniPlanner</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/auth" className="text-gray-600 hover:text-gray-900 font-medium">
                Sign In
              </Link>
              <Link to="/auth">
                <Button variant="primary">Get Started</Button>
              </Link>
            </div>
          </div>
        </nav>

        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Plan Your Path to <span className="text-primary-600">Top Universities</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              Build a compelling portfolio, track your progress, and get AI-powered recommendations to strengthen your university applications.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/auth">
                <Button size="lg" variant="primary">
                  Start Building Your Future
                </Button>
              </Link>
              <Button size="lg" variant="outline">
                See How It Works
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
              Everything You Need to Stand Out
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Target size={32} />,
                  title: 'Track Your Portfolio',
                  description: 'Store courses, test scores, extracurriculars, and achievements in one organized place.',
                },
                {
                  icon: <Lightbulb size={32} />,
                  title: 'Get Smart Recommendations',
                  description: 'Receive personalized insights on what to improve to reach your target universities.',
                },
                {
                  icon: <TrendingUp size={32} />,
                  title: 'Discover Opportunities',
                  description: 'Find scholarships, programs, and competitions that match your profile and goals.',
                },
              ].map((feature) => (
                <div key={feature.title} className="bg-white rounded-xl p-8 border border-gray-200">
                  <div className="w-16 h-16 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
              Why Students Trust UniPlanner
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Shield size={24} />,
                  stat: 'Secure & Private',
                  description: 'Your data is encrypted and protected.',
                },
                {
                  icon: <Users size={24} />,
                  stat: '10,000+ Students',
                  description: 'Join thousands planning their future.',
                },
                {
                  icon: <GraduationCap size={24} />,
                  stat: '500+ Universities',
                  description: 'Comprehensive school database.',
                },
              ].map((item) => (
                <div key={item.stat} className="text-center p-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-100 text-secondary-600 mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{item.stat}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary-600 py-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Plan Your Success?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join thousands of students who are already building their future with UniPlanner.
            </p>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="bg-white text-primary-600 border-white hover:bg-primary-50">
                Get Started Free
              </Button>
            </Link>
          </div>
        </section>

        <footer className="border-t border-gray-200 py-8">
          <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
            <p>&copy; 2024 UniPlanner. All rights reserved.</p>
          </div>
        </footer>
      </div>
    )
  }
}
