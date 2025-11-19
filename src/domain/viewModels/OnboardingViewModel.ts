export type OnboardingStepId = 'profile' | 'academics' | 'interests' | 'personality'

export interface OnboardingField {
  id: string
  label: string
  placeholder: string
  type: 'text' | 'number' | 'select' | 'textarea'
  options?: string[]
}

export interface OnboardingStep {
  id: OnboardingStepId
  title: string
  description: string
  fields: OnboardingField[]
}

export class OnboardingViewModel {
  private readonly steps: OnboardingStep[]

  constructor() {
    this.steps = [
      {
        id: 'profile',
        title: 'Profile Basics',
        description: 'Tell us who you are and what you are aiming for.',
        fields: [
          { id: 'name', label: 'Full Name', placeholder: 'Maya Patel', type: 'text' },
          { id: 'email', label: 'Email Address', placeholder: 'you@example.com', type: 'text' },
          {
            id: 'intendedMajor',
            label: 'Intended Major',
            placeholder: 'Computer Engineering',
            type: 'select',
            options: ['Computer Engineering', 'Biology', 'Business', 'Design'],
          },
        ],
      },
      {
        id: 'academics',
        title: 'Academic Snapshot',
        description: 'Share grades and testing benchmarks.',
        fields: [
          { id: 'gpa', label: 'Current GPA', placeholder: '3.78', type: 'number' },
          { id: 'targetGpa', label: 'Target GPA', placeholder: '3.90', type: 'number' },
          {
            id: 'testingPlan',
            label: 'Testing Plan',
            placeholder: 'SAT retake in December focusing on Reading.',
            type: 'textarea',
          },
        ],
      },
      {
        id: 'interests',
        title: 'Interests & Impact',
        description: 'Highlight your activities and passions.',
        fields: [
          { id: 'anchorActivity', label: 'Signature Activity', placeholder: 'Robotics captain mentoring middle school teams.', type: 'textarea' },
          { id: 'growthArea', label: 'Growth Area', placeholder: 'Scholarship research for engineering students.', type: 'textarea' },
        ],
      },
      {
        id: 'personality',
        title: 'Personality Snapshot',
        description: 'Answer short prompts so UniPlanner can tailor guidance.',
        fields: [
          {
            id: 'promptOne',
            label: 'What impact do you want to create in college?',
            placeholder: 'Describe the community or innovation you hope to champion.',
            type: 'textarea',
          },
          {
            id: 'promptTwo',
            label: 'Share a story that captures what you value.',
            placeholder: 'Tell us about a time you stood up for something meaningful.',
            type: 'textarea',
          },
        ],
      },
    ]
  }

  public getSteps(): OnboardingStep[] {
    return [...this.steps]
  }

  public getStep(index: number): OnboardingStep {
    return this.steps[index]
  }

  public getProgress(index: number): number {
    return Math.round(((index + 1) / this.steps.length) * 100)
  }
}
