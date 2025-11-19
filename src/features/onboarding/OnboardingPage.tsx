import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../../components/common/Card'
import { Button } from '../../components/common/Button'
import { OnboardingViewModel } from '../../domain/viewModels/OnboardingViewModel'
import { ProgressBar } from '../../components/common/ProgressBar'
import { GraduationCap, ChevronRight, ChevronLeft } from 'lucide-react'

export function OnboardingPage() {
  const navigate = useNavigate()
  const viewModel = new OnboardingViewModel()
  const [currentStep, setCurrentStep] = React.useState(0)
  const steps = viewModel.getSteps()
  const step = viewModel.getStep(currentStep)
  const progress = viewModel.getProgress(currentStep)

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      navigate('/dashboard')
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-primary-600" size={32} />
            <span className="text-xl font-bold text-primary-600">UniPlanner</span>
          </div>
          <div className="text-sm text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <ProgressBar value={progress} label={`${progress}% Complete`} />
        </div>

        <Card>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{step.title}</h1>
            <p className="text-gray-600">{step.description}</p>
          </div>

          <form className="space-y-6">
            {step.fields.map((field) => (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    className="input-field resize-none"
                    placeholder={field.placeholder}
                    rows={4}
                  />
                ) : field.type === 'select' ? (
                  <select className="input-field">
                    <option value="">Choose an option</option>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input type={field.type} className="input-field" placeholder={field.placeholder} />
                )}
              </div>
            ))}
          </form>
        </Card>

        <div className="flex items-center justify-between mt-8">
          <Button variant="outline" onClick={handlePrev} disabled={currentStep === 0}>
            <ChevronLeft size={18} className="inline mr-1" />
            Previous
          </Button>
          <Button variant="primary" onClick={handleNext}>
            {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next Step'}
            <ChevronRight size={18} className="inline ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}
