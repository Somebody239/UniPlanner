import { Achievement } from '../models/Achievement'
import { Course } from '../models/Course'
import { Extracurricular } from '../models/Extracurricular'
import { PersonalityResponse, UserProfile } from '../models/User'
import { StandardizedScore } from '../models/Score'

export interface AcademicSummary {
  gpa: number
  targetGpa: number
  honorsCourses: number
  apCourses: number
  recentTrend: Array<{ term: string; gpa: number }>
}

export interface CategoryStrength {
  label: string
  current: number
  target: number
  emphasis: 'academics' | 'extracurriculars' | 'testing' | 'personal'
}

export class PortfolioService {
  private readonly userProfile: UserProfile
  private readonly courses: Course[]
  private readonly scores: StandardizedScore[]
  private readonly extracurriculars: Extracurricular[]
  private readonly achievements: Achievement[]

  constructor() {
    const personalityResponses = [
      new PersonalityResponse(
        'Share a story that reflects your curiosity.',
        'During a robotics challenge, I rebuilt our sensor stack overnight after it failed mid-competition. The thrill of troubleshooting reinforced how much I enjoy pushing technical boundaries.',
        new Date('2024-08-01'),
      ),
      new PersonalityResponse(
        'What type of community do you hope to build in college?',
        'I want to create inclusive maker spaces where younger students feel confident enough to prototype ambitious ideas without fear of failing.',
        new Date('2024-09-15'),
      ),
    ]

    this.userProfile = new UserProfile({
      id: 'user-1',
      name: 'Maya Patel',
      email: 'maya@uniplanner.ai',
      intendedMajor: 'Computer Engineering',
      gpa: 3.78,
      targetGpa: 3.9,
      strengths: ['Problem solving', 'Leadership', 'Community impact'],
      growthAreas: ['Scholarship strategy', 'Niche research experience'],
      createdAt: new Date('2024-01-01'),
      personalityResponses,
    })

    this.courses = [
      new Course({
        id: 'course-1',
        userId: 'user-1',
        name: 'AP Calculus BC',
        grade: 96,
        year: 2024,
        semester: 'Spring',
        createdAt: new Date('2024-06-01'),
      }),
      new Course({
        id: 'course-2',
        userId: 'user-1',
        name: 'AP Physics C',
        grade: 92,
        year: 2024,
        semester: 'Spring',
        createdAt: new Date('2024-06-01'),
      }),
      new Course({
        id: 'course-3',
        userId: 'user-1',
        name: 'Honors English',
        grade: 90,
        year: 2023,
        semester: 'Fall',
        createdAt: new Date('2023-12-15'),
      }),
      new Course({
        id: 'course-4',
        userId: 'user-1',
        name: 'AP Computer Science A',
        grade: 98,
        year: 2023,
        semester: 'Fall',
        createdAt: new Date('2023-12-15'),
      }),
      new Course({
        id: 'course-5',
        userId: 'user-1',
        name: 'AP Statistics',
        grade: 94,
        year: 2023,
        semester: 'Spring',
        createdAt: new Date('2023-05-25'),
      }),
      new Course({
        id: 'course-6',
        userId: 'user-1',
        name: 'Engineering Design Lab',
        grade: 88,
        year: 2023,
        semester: 'Spring',
        createdAt: new Date('2023-05-25'),
      }),
    ]

    this.scores = [
      new StandardizedScore({
        id: 'score-1',
        userId: 'user-1',
        testType: 'SAT',
        score: 1510,
        sectionScores: {
          Math: 780,
          Reading: 730,
        },
        dateTaken: new Date('2024-05-01'),
        createdAt: new Date('2024-05-02'),
      }),
      new StandardizedScore({
        id: 'score-2',
        userId: 'user-1',
        testType: 'ACT',
        score: 34,
        sectionScores: {
          STEM: 35,
          English: 33,
        },
        dateTaken: new Date('2023-12-10'),
        createdAt: new Date('2023-12-11'),
      }),
    ]

    this.extracurriculars = [
      new Extracurricular({
        id: 'activity-1',
        userId: 'user-1',
        title: 'Robotics Captain',
        description: 'Led a 14-person team that qualified for Worlds and created a mentorship pipeline for middle school students.',
        level: 'International',
        hoursPerWeek: 12,
        yearsParticipated: 3,
        createdAt: new Date('2022-06-01'),
      }),
      new Extracurricular({
        id: 'activity-2',
        userId: 'user-1',
        title: 'STEM Equity Fellowship',
        description: 'Designed weekend electronics workshops for underrepresented students with 120 participants to date.',
        level: 'Community',
        hoursPerWeek: 6,
        yearsParticipated: 2,
        createdAt: new Date('2023-01-15'),
      }),
      new Extracurricular({
        id: 'activity-3',
        userId: 'user-1',
        title: 'AI Research Intern',
        description: 'Supported a university lab by benchmarking computer vision models for accessibility tools.',
        level: 'National',
        hoursPerWeek: 10,
        yearsParticipated: 1,
        createdAt: new Date('2024-06-01'),
      }),
    ]

    this.achievements = [
      new Achievement({
        id: 'achievement-1',
        userId: 'user-1',
        title: 'NASA App Development Challenge Winner',
        description: 'Co-created a data visualization app adopted by the regional science center.',
        category: 'STEM Innovation',
        awardedBy: 'NASA',
        dateAwarded: new Date('2024-03-10'),
        createdAt: new Date('2024-03-10'),
      }),
      new Achievement({
        id: 'achievement-2',
        userId: 'user-1',
        title: 'State AP Scholar',
        category: 'Academics',
        awardedBy: 'College Board',
        dateAwarded: new Date('2023-07-01'),
        createdAt: new Date('2023-07-01'),
      }),
    ]
  }

  public getUserProfile(): UserProfile {
    return this.userProfile
  }

  public getCourses(): Course[] {
    return [...this.courses]
  }

  public getRecentCourses(limit = 4): Course[] {
    return [...this.courses]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit)
  }

  public getStandardizedScores(): StandardizedScore[] {
    return [...this.scores]
  }

  public getExtracurriculars(): Extracurricular[] {
    return [...this.extracurriculars]
  }

  public getAchievements(): Achievement[] {
    return [...this.achievements]
  }

  public getAcademicSummary(): AcademicSummary {
    const honorsCourses = this.courses.filter((course) => course.name.includes('Honors')).length
    const apCourses = this.courses.filter((course) => course.name.includes('AP')).length
    const recentTrend = [
      { term: 'Fall 2023', gpa: 3.68 },
      { term: 'Spring 2024', gpa: 3.82 },
      { term: 'Projected Fall 2024', gpa: 3.88 },
    ]

    return {
      gpa: this.userProfile.gpa,
      targetGpa: this.userProfile.targetGpa,
      honorsCourses,
      apCourses,
      recentTrend,
    }
  }

  public getCategoryStrengths(): CategoryStrength[] {
    return [
      {
        label: 'STEM Coursework',
        current: 84,
        target: 92,
        emphasis: 'academics',
      },
      {
        label: 'Leadership Depth',
        current: 91,
        target: 95,
        emphasis: 'extracurriculars',
      },
      {
        label: 'Testing Scores',
        current: 88,
        target: 94,
        emphasis: 'testing',
      },
      {
        label: 'Personal Narrative',
        current: 76,
        target: 90,
        emphasis: 'personal',
      },
    ]
  }
}
