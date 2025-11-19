export type ActivityLevel = 'Local' | 'State' | 'National' | 'International' | 'School' | 'Community';

export class Extracurricular {
  public readonly id: string;
  public readonly userId: string;
  public title: string;
  public description?: string;
  public level: ActivityLevel;
  public hoursPerWeek: number;
  public yearsParticipated: number;
  public readonly createdAt: Date;

  constructor(params: {
    id: string;
    userId: string;
    title: string;
    description?: string;
    level: ActivityLevel;
    hoursPerWeek: number;
    yearsParticipated: number;
    createdAt: Date;
  }) {
    this.id = params.id;
    this.userId = params.userId;
    this.title = params.title;
    this.description = params.description;
    this.level = params.level;
    this.hoursPerWeek = params.hoursPerWeek;
    this.yearsParticipated = params.yearsParticipated;
    this.createdAt = params.createdAt;
  }

  public get totalHours(): number {
    return this.hoursPerWeek * 52 * this.yearsParticipated;
  }
}
