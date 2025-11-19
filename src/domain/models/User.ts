export class PersonalityResponse {
  public readonly prompt: string
  public response: string
  public readonly createdAt: Date

  constructor(prompt: string, response: string, createdAt: Date) {
    this.prompt = prompt
    this.response = response
    this.createdAt = createdAt
  }
}

export class UserProfile {
  public readonly id: string
  public name: string
  public email: string
  public intendedMajor: string
  public gpa: number
  public targetGpa: number
  public strengths: string[]
  public growthAreas: string[]
  public readonly createdAt: Date
  public readonly personalityResponses: PersonalityResponse[]

  constructor(params: {
    id: string
    name: string
    email: string
    intendedMajor: string
    gpa: number
    targetGpa: number
    strengths: string[]
    growthAreas: string[]
    createdAt: Date
    personalityResponses: PersonalityResponse[]
  }) {
    this.id = params.id
    this.name = params.name
    this.email = params.email
    this.intendedMajor = params.intendedMajor
    this.gpa = params.gpa
    this.targetGpa = params.targetGpa
    this.strengths = params.strengths
    this.growthAreas = params.growthAreas
    this.createdAt = params.createdAt
    this.personalityResponses = params.personalityResponses
  }

  public get progressTowardGpaGoal(): number {
    if (this.targetGpa === 0) {
      return 0
    }

    const ratio = this.gpa / this.targetGpa
    return Math.min(1, Number(ratio.toFixed(2)))
  }

  public get profileCompletion(): number {
    const sections = [
      this.name,
      this.email,
      this.intendedMajor,
      this.personalityResponses.length > 0 ? 'personality' : '',
    ]

    const completed = sections.filter((section) => Boolean(section)).length
    return Number(((completed / sections.length) * 100).toFixed(0))
  }
}
